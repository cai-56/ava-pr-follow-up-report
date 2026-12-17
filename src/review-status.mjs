import { setTimeout as delay } from 'node:timers/promises';
import { latestDiscussion, withDiscussion } from './discussion.mjs';

const completedStates = new Set(['APPROVED', 'CHANGES_REQUESTED', 'COMMENTED', 'DISMISSED']);
const timeoutMs = 8000;
const maxReviewPages = 3;
const concurrentCandidates = 4;

function source(label, url) {
  return { label, url };
}

function guidance(status, action, ...evidence) {
  return { status, action, evidence };
}

function unavailableReview(base) {
  return guidance('审阅状态待核实', '打开原帖确认最新审阅状态。', source('PR 原帖', base));
}

function withConfirmedConflict(review, pull, api) {
  if (pull.state !== 'open' || pull.draft || pull.mergeable !== false || pull.mergeable_state !== 'dirty') {
    return review;
  }
  return {
    ...review,
    blocker: '存在合并冲突',
    action: '先在原帖定位冲突并同步目标分支，处理完再按审阅状态跟进。',
    evidence: [...review.evidence, source('GitHub 合并状态', api)],
  };
}

function reviewSource(base, review, label) {
  const url = Number.isSafeInteger(review.id) && review.id > 0
    ? `${base}#pullrequestreview-${review.id}`
    : base;
  return source(label, url);
}

function human(user) {
  return user?.type === 'User' && !user.login?.endsWith('[bot]');
}

function pendingReviewText(pull) {
  const names = [
    ...pull.requested_reviewers.filter(human).map(user => user.login),
    ...pull.requested_teams.map(team => team.slug),
  ].filter(Boolean);
  const listed = names.slice(0, 2).join('、');
  return names.length > 2 ? `${listed} 等 ${names.length} 个审阅方` : listed;
}

export function evaluateReviewState(base, pull, reviews) {
  const original = source('PR 原帖', base);
  if (pull.state === 'closed') {
    return guidance(pull.merged ? '已合入' : '已关闭', '核对原帖状态，并从后续待办中移除。', original);
  }
  if (pull.draft) {
    return guidance('草稿待就绪', '确认作者需要哪些帮助才能转为可评审。', original);
  }

  if (reviews === null) return unavailableReview(base);

  const requested = pendingReviewText(pull);
  const requestSource = source('原帖审阅请求', base);
  const humanReviews = reviews.filter(review => completedStates.has(review.state)
    && human(review.user) && review.user.id !== pull.user?.id);
  const lastDecisionByReviewer = new Map();
  for (const review of humanReviews) {
    if (review.state !== 'COMMENTED') lastDecisionByReviewer.set(review.user.id, review);
  }
  const decisions = humanReviews.filter(review =>
    lastDecisionByReviewer.get(review.user.id) === review && review.state !== 'DISMISSED'
  );
  const onHead = review => review.commit_id === pull.head.sha;
  const changes = decisions.findLast(review => review.state === 'CHANGES_REQUESTED' && onHead(review));
  if (changes) {
    return guidance('已有修改请求', '查看修改请求，确认作者是否已处理，并约定复审。', reviewSource(base, changes, '人工修改请求'));
  }

  const approvals = decisions.filter(review => review.state === 'APPROVED' && onHead(review));
  const approvalLinks = approvals.slice(-2).map((review, i, last) =>
    reviewSource(base, review, last.length === 1 ? '人工批准' : `人工批准 ${i + 1}`));
  const needsOneMore = pull.labels?.some(label => label.name === 'needs-1-more-lgtm');
  if (approvals.length && (requested || needsOneMore)) {
    const action = needsOneMore
      ? '原帖标记还需 1 次 LGTM。' + (requested
        ? `查看审阅请求（${requested}）。`
        : '当前未列出审阅人，请确认由谁补充审阅。')
      : `查看审阅请求（${requested}），确认是否还需补充评审。`;
    const evidence = needsOneMore ? source('原帖 LGTM 标签', base) : requestSource;
    return guidance('已有人工批准，仍待审阅', action, ...approvalLinks, evidence);
  }
  if (approvals.length) {
    return guidance('已有人工批准', '核对仓库的其他合入条件。', ...approvalLinks);
  }

  const previous = decisions.at(-1);
  if (previous?.commit_id) {
    return guidance('已有旧提交的审阅结论', '对照旧结论与最新提交，确认是否需要复审。', reviewSource(base, previous, '旧提交的审阅'));
  }
  if (previous) {
    return guidance('审阅对应提交待核实', '打开评审记录，确认对应提交及下一步。', reviewSource(base, previous, '人工审阅'));
  }
  const feedback = humanReviews.findLast(review => review.state === 'COMMENTED');
  if (feedback) {
    return guidance('已有人工审阅反馈', '查看评审意见并确认当前待办。', reviewSource(base, feedback, '人工审阅反馈'));
  }
  const dismissed = humanReviews.findLast(review => review.state === 'DISMISSED');
  if (dismissed) {
    return guidance('已有审阅被撤销', '查看撤销记录并确认是否需要复审。', reviewSource(base, dismissed, '撤销的审阅'));
  }
  if (requested) {
    return guidance('等待首轮人工审阅', `原帖已请求审阅（${requested}）。确认首轮安排。`, requestSource);
  }
  return guidance('未见正式人工审阅', '打开原帖核对讨论与检查结果，再决定是否分配审阅。', original);
}

async function readGitHub(url, headers, request) {
  const response = await request(url, { headers, signal: AbortSignal.timeout(timeoutMs) });
  if (!response.ok) throw new Error(`GitHub 返回 HTTP ${response.status}`);
  return { payload: await response.json(), hasNextPage: response.headers.get('link')?.includes('rel="next"') };
}

async function readPages(api, headers, request) {
  const records = [];
  for (let page = 1; page <= maxReviewPages; page++) {
    const { payload, hasNextPage } = await readGitHub(`${api}?per_page=100&page=${page}`, headers, request);
    if (!Array.isArray(payload)) throw new Error('GitHub 记录格式异常');
    records.push(...payload);
    if (!hasNextPage) return records;
  }
  throw new Error('记录超过读取页数上限');
}

async function addDiscussion(repository, base, pull, review, headers, request) {
  if (pull.state !== 'open' || pull.comments === 0) return review;
  const root = `https://api.github.com/repos/${repository}`;
  try {
    const comments = await readPages(`${root}/issues/${pull.number}/comments`, headers, request);
    if (Number.isInteger(pull.comments) && comments.length !== pull.comments) {
      throw new Error('评论总数发生变化');
    }
    const discussion = latestDiscussion(base, pull, comments);
    if (!discussion) return review;
    const sha = pull.head.sha;
    let head = null;
    if (/^[a-f0-9]{40}$/i.test(sha)) {
      const record = await readGitHub(`${root}/commits/${sha}`, headers, request).catch(() => null);
      const at = record?.payload?.commit?.committer?.date;
      if (record?.payload?.sha === sha && Number.isFinite(Date.parse(at))) {
        head = { at, url: `${base}/commits/${sha}` };
      }
    }
    return withDiscussion(review, discussion, head);
  } catch (error) {
    console.warn(`无法核实 ${repository}#${pull.number} 的普通评论。 ${error.message}`);
    return { ...review, discussionUnavailable: true };
  }
}

// GitHub may return null on the first read while computing mergeability.
async function readPull(api, headers, request, wait) {
  const first = await readGitHub(api, headers, request);
  const pull = first.payload;
  if (pull?.state !== 'open' || pull.draft || pull.mergeable !== null) return first;
  await wait(1500);
  return readGitHub(api, headers, request).catch(() => first);
}

export async function collectPriorityReviews(repository, priority, token, request = fetch, wait = delay) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'ava-pr-follow-up-report',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
  async function inspect({ number }) {
    const base = `https://github.com/${repository}/pull/${number}`;
    const api = `https://api.github.com/repos/${repository}/pulls/${number}`;
    try {
      const [details, reviewLog] = await Promise.allSettled([
        readPull(api, headers, request, wait),
        readPages(api + '/reviews', headers, request),
      ]);
      if (details.status === 'rejected') throw details.reason;
      const { payload: pull } = details.value;
      if (pull?.number !== number || !['open', 'closed'].includes(pull.state) || !pull.head?.sha
        || !Array.isArray(pull.requested_reviewers) || !Array.isArray(pull.requested_teams)) {
        throw new Error('GitHub 返回了不完整的 PR 信息');
      }
      if (reviewLog.status === 'rejected') {
        console.warn(`无法读取 ${repository}#${number} 的审阅记录。 ${reviewLog.reason.message}`);
      }
      const reviews = reviewLog.status === 'fulfilled' ? reviewLog.value : null;
      const review = await addDiscussion(repository, base, pull, evaluateReviewState(base, pull, reviews), headers, request);
      if (pull.state === 'open' && !pull.draft && pull.mergeable == null) {
        review.mergePending = true;
      }
      return [number, withConfirmedConflict(review, pull, api)];
    } catch (error) {
      console.warn(`无法补充 ${repository}#${number} 的审阅状态。 ${error.message}`);
      return [number, unavailableReview(base)];
    }
  }
  // Bound the burst of PR, review and discussion requests on busy weeks.
  const entries = [];
  for (let start = 0; start < priority.length; start += concurrentCandidates) {
    const batch = priority.slice(start, start + concurrentCandidates);
    entries.push(...await Promise.all(batch.map(inspect)));
  }
  return new Map(entries);
}
