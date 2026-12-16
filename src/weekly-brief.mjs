// Titles and labels describe intent at collection time. A merge is not a release.
const types = [
  ['feature', '新增功能', /^(?:feat|features?|enhancement|新功能|新增功能|新增|功能)$/i],
  ['fix', '问题修复', /^(?:fix(?:es)?|hotfix|bug[ -]?fix|bug|修复|修正|问题修复)$/i],
  ['docs', '文档', /^(?:docs?|documentation|文档)$/i],
  ['other', '其他'],
];

export const mergeRule = '合入按标题前缀分类，缺少明确前缀时参考标签，无法确定的归入其他。合入记录不代表已发布。';
export const issueRule = '优先列出仍开放的 Issue，再按评论数和创建时间降序排列，最多展示三条。状态以采集时为准。';

function classify(pr) {
  const title = String(pr.title ?? '').trim();
  const prefix = title.match(/^(?:\[|【)?([a-z-]+|[\u4e00-\u9fff]+)(?=[(（!:：\]】\s]|$)/i)?.[1];
  const match = word => types.find(([, , re]) => re?.test(word))?.[0];
  const key = prefix && match(prefix);
  if (key) return { key, basis: '标题' };
  const labels = new Set((pr.labels ?? []).map(label => match(label.trim())).filter(Boolean));
  if (labels.size === 1) return { key: [...labels][0], basis: '标签' };
  return { key: 'other', basis: '未归类' };
}

export function buildWeeklyBrief(repository, issues, merged, opened) {
  const base = 'https://github.com/' + repository;
  const groups = types.map(([key, label]) => ({ key, label, items: [] }));
  for (const pr of merged) {
    const { key, basis } = classify(pr);
    groups.find(group => group.key === key).items.push({
      number: pr.number, title: pr.title || '标题未知', url: base + '/pull/' + pr.number, basis,
    });
  }

  const picks = [...issues].sort((a, b) =>
    Number(b.state === 'open') - Number(a.state === 'open')
    || (b.comments ?? 0) - (a.comments ?? 0)
    || Date.parse(b.createdAt) - Date.parse(a.createdAt)
    || b.number - a.number
  ).slice(0, 3).map(issue => ({
    number: issue.number, title: issue.title || '标题未知', url: base + '/issues/' + issue.number,
    state: issue.state === 'open' ? '仍开放' : '已关闭', comments: issue.comments,
  }));
  const active = groups.filter(group => group.items.length);
  const categories = active.map(g => g.label + ' ' + g.items.length + ' 条').join('、');
  const change = merged.length ? '合入 ' + merged.length + ' 条 PR，其中' + categories + '。' : '本周没有合入 PR。';
  const text = opened || merged.length
    ? '新增 ' + issues.length + ' 条 Issue、' + opened + ' 条 PR。' + change
    : issues.length ? '本周新增 ' + issues.length + ' 条 Issue，没有新开或合入 PR。'
      : '本周没有新增 Issue、新开 PR 或合入 PR。';
  return { text, groups, issues: picks, mergeRule, issueRule };
}
