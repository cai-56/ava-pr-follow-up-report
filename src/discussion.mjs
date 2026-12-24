// Strip the destination, not the label or suffix in [pkg](url)@4.0.7.
// Allow a parenthesized URL segment and an optional link title.
const inlineLink = /\[([^[\]]+)\]\(\s*(?:<https?:\/\/[^>\s]+>|https?:\/\/(?:[^\s()<>]|\([^\s()]*\))+)(?:\s+(?:"[^"]*"|'[^']*'|\([^()]*\)))?\s*\)/gi;
const reviewSubject = /^<?https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/pull\/\d+(#discussion_r\d+)>?(?=\s)/i;

function withoutUrls(line) {
  const labeled = line.replace(inlineLink, '$1');
  const anchor = labeled.match(reviewSubject)?.[1];
  const text = labeled.replace(/<https?:\/\/[^>\s]+>|https?:\/\/[^\s<>，。！？；：、]+/gi, '');
  // Only keep a review reference as the subject of a sentence. Ignore link-only lines.
  return anchor && /[\p{L}\p{N}]/u.test(text) ? anchor + text : text;
}

// Comments in the Conversation tab are evidence of discussion only.
// Ignore quoted text, code blocks and bot commands before looking for change requests.
function linesOf(body) {
  return body.replace(/<!--[\s\S]*?(?:-->|$)/g, '').replace(/(```|~~~)[\s\S]*?(?:\1|$)/g, '')
    .split(/\r?\n/).map(line => line.trim())
    // Keep numeric bounds like >22 and >= 18. A leading "> " still quotes another comment.
    .filter(line => line && !/^(?:>(?!\d|=\s*\d)|\/\w|<!--)/.test(line))
    // Keep technical text literal. Markdown escapes it on output and the dashboard uses textContent.
    .map(line => withoutUrls(line).replace(/`/g, '')
      .replace(/(^|\s)(\*{1,2})([^*\s][^*]*)\2/g, '$1$3')
      .replace(/(^|\s)@[\w-]+(?=$|[\s,.:;!?，。：；！？、])/g, '$1').trim())
    .filter(line => /[\p{L}\p{N}]/u.test(line) && !/^(?:thx|thanks?(?: you)?|lgtm|谢谢|感谢|收到|好的|ok)[.!！。\s]*$/i.test(line));
}

function excerpts(lines) {
  const points = lines.filter(line => /^(?:[-+]|\d+[.)、])\s+/.test(line));
  return (points.length ? points : lines).slice(0, points.length ? 3 : 1).map(line => {
    const text = line.replace(/^(?:[-+]|\d+[.)、])\s+/, '').trim();
    const sentence = text.match(/^.+?[。！？]/u)?.[0] || text;
    const words = Array.from(sentence);
    const length = points.length ? 48 : 88;
    return words.slice(0, length).join('') + (words.length > length ? '…' : '');
  });
}

function isHuman(comment) {
  return comment.user?.type === 'User' && !comment.user.login?.endsWith('[bot]')
    && Number.isSafeInteger(comment.user.id) && Number.isSafeInteger(comment.id) && comment.id > 0
    && Number.isFinite(Date.parse(comment.created_at)) && typeof comment.body === 'string'
    // Some automation posts under a user account with an explicit report heading.
    && !/^\s*#{1,6}\s*自动\s*PR\s*质量评估/i.test(comment.body);
}

export function latestDiscussion(base, pull, comments) {
  const author = pull.user?.id;
  if (!Number.isSafeInteger(author)) throw new Error('缺少 PR 作者信息');
  const visible = comments.filter(isHuman).sort((a, b) => Date.parse(a.created_at) - Date.parse(b.created_at) || a.id - b.id);
  const discussion = visible.findLast(c => c.user.id !== author && linesOf(c.body).length);
  if (!discussion) return null;
  const lines = linesOf(discussion.body);
  const suggestion = /建议(?:增加|补|修改|定稿|改|按|使用|加|统一|将|在|先|把|移除|调整)|请(?:补|改|修|增加|添加|调整|将|处理|规定)|合并前.{0,20}(?:需|请)|\b(?:please|pls|could you|can you)\s+(?:add|fix|change|update|remove|address|rename|include|use|move|avoid)\b|\b(?:merge blocker|still not addressed)\b/i.test(lines.join(' '));
  const time = Math.max(Date.parse(discussion.created_at), Date.parse(discussion.updated_at) || 0);
  const response = visible.findLast(c => c.user.id === author && Date.parse(c.created_at) > time && linesOf(c.body).length);
  const url = c => base + '#issuecomment-' + c.id;
  return {
    url: url(discussion), at: new Date(time).toISOString(), excerpts: excerpts(lines), suggestion,
    ...(response ? { reply: { url: url(response), at: response.created_at } } : {}),
  };
}

// Only compare the current head's committer date with the comment timestamp.
// A later commit or reply does not prove that feedback has been addressed.
export function withDiscussion(review, discussion, head) {
  if (!discussion) return review;
  const later = head && Date.parse(head.at) > Date.parse(discussion.at);
  const progress = [
    discussion.reply && '作者随后有回复',
    head ? (later ? '最新提交晚于评论' : '未见比评论更晚的提交') : '提交时间待核实',
  ].filter(Boolean).join('，');
  const evidence = [...review.evidence, { label: '普通评论', url: discussion.url }];
  if (discussion.reply) evidence.push({ label: '作者后续回复', url: discussion.reply.url });
  if (head) evidence.push({ label: '当前提交', url: head.url });
  const result = { ...review, evidence, discussion: { ...discussion, head, progress } };
  if (!['未见正式人工审阅', '等待首轮人工审阅'].includes(review.status)) return result;
  if (review.status === '等待首轮人工审阅') result.status = '已请求正式审阅';
  // Retain formal review/request status separately from a discussion-based action.
  if (!discussion.suggestion) {
    result.action = '先回看普通评论，再确认是否需要安排正式审阅。';
  } else if (later) {
    result.nextStep = '核对改动';
    result.action = '对照评论与当前提交核实改动，再决定是否复审。';
  } else if (discussion.reply) {
    result.nextStep = '核对作者回复';
    result.action = '先核对作者回复，确认还有哪些修改待处理。';
  } else {
    result.nextStep = '待作者确认';
    result.action = '普通评论中有修改建议。请先向作者确认处理进度，再安排审阅。';
  }
  return result;
}
