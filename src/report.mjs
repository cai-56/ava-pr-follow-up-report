const day = 24 * 60 * 60 * 1000;
const beijingOffset = 8 * 60 * 60 * 1000;

export function parseRepository(value) {
  const repository = value.trim();
  if (!/^[a-z\d][a-z\d-]{0,38}\/[a-z\d_.-]{1,100}$/i.test(repository) || /\/\.{1,2}$/.test(repository)) {
    throw new Error('REPORT_REPOSITORY must be a GitHub owner/name.');
  }
  return repository;
}

export function reportPeriod(now, weekEnd = '') {
  const localToday = new Date(now.getTime() + beijingOffset);
  localToday.setUTCHours(0, 0, 0, 0);
  const localMonday = localToday.getTime() - ((localToday.getUTCDay() + 6) % 7) * day;
  let localEnd = localMonday;
  if (weekEnd) {
    const requested = new Date(`${weekEnd}T00:00:00Z`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(weekEnd) || !Number.isFinite(requested.getTime()) ||
        requested.toISOString().slice(0, 10) !== weekEnd || requested.getUTCDay() !== 1 || requested.getTime() > localMonday) {
      throw new Error('REPORT_WEEK_END must be a past or current Monday in YYYY-MM-DD format (Beijing time).');
    }
    localEnd = requested.getTime();
  }
  return { start: new Date(localEnd - beijingOffset - 7 * day), end: new Date(localEnd - beijingOffset) };
}

export function sqlTime(date) {
  return date.toISOString().slice(0, 19).replace('T', ' ');
}

export function withFollowUpParameters(sql, snapshotAt, firstContributorLabel = '') {
  return sql.replaceAll('{{SNAPSHOT_UTC}}', sqlTime(snapshotAt))
    .replaceAll('{{FIRST_CONTRIBUTOR_LABEL}}', () => firstContributorLabel.replaceAll("'", "''"));
}

export function beijingTime(date) {
  return sqlTime(new Date(date.getTime() + beijingOffset));
}

function markdownCell(value) {
  return String(value ?? '未知')
    .replace(/\s+/g, ' ')
    .trim()
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replace(/[\\`*_{}\[\]~|]/g, '\\$&') || '未知';
}

function pullRequestUrl(repository, pr) {
  if (!Number.isSafeInteger(pr.number) || pr.number < 1) {
    throw new Error('AVA returned an invalid pull request number.');
  }
  const href = `https://github.com/${repository}/pull/${pr.number}`;
  return pr.html_url?.toLowerCase() === href.toLowerCase() ? pr.html_url : href;
}

function reasonsFor(pr, firstContributorLabel) {
  const reasons = [];
  if (pr.first_time_contributor) {
    reasons.push(pr.first_contributor_source === 'label'
      ? `首次贡献者（仓库标签 ${markdownCell(firstContributorLabel)}）`
      : '首次贡献者');
  }
  if (pr.stale_non_draft) reasons.push('长期未更新');
  return reasons.join('、');
}

function suggestedAction(pr) {
  if (!pr.first_time_contributor) return '回看最新讨论，确认下一步和跟进人。';
  return pr.is_draft
    ? '欢迎贡献者，确认草稿转为可评审状态还需要哪些帮助。'
    : '回看讨论，确认贡献者是否已收到明确的下一步。';
}

function renderPriority(repository, pr, firstContributorLabel) {
  return `- [#${pr.number}](${pullRequestUrl(repository, pr)}) ${markdownCell(pr.title)} — **${reasonsFor(pr, firstContributorLabel)}**，静置 ${pr.idle_days} 天。${suggestedAction(pr)}`;
}

function renderRow(repository, pr, firstContributorLabel) {
  const draft = { true: '是', false: '否' }[pr.is_draft] ?? '未知';
  return `| [#${pr.number}](${pullRequestUrl(repository, pr)}) | ${markdownCell(pr.title)} | ${markdownCell(pr.author)} | ${markdownCell(pr.author_association)} | ${draft} | ${markdownCell(pr.created_at)} | ${markdownCell(pr.updated_at)} | ${pr.idle_days} | ${reasonsFor(pr, firstContributorLabel)} |`;
}

function githubActivityLinks(repository, period) {
  const start = period.start.toISOString().slice(0, 19) + 'Z';
  // GitHub's range includes its last second, while the report's end is exclusive.
  const lastSecond = new Date(period.end.getTime() - 1000).toISOString().slice(0, 19) + 'Z';
  const window = `created:${start}..${lastSecond}`;
  const base = `https://github.com/${repository}`;
  const search = (path, kind) => `${base}/${path}?${new URLSearchParams({ q: `is:${kind} ${window}` })}`;
  return { issues: search('issues', 'issue'), prs: search('pulls', 'pr') };
}

export function renderReport({ repository, period, snapshotAt, activity, followUps, firstContributorLabel = '' }) {
  const activityLinks = githubActivityLinks(repository, period);
  const overdue = followUps.filter(pr => pr.stale_non_draft).length;
  const newcomers = followUps.filter(pr => pr.first_time_contributor);
  const priorityItems = [...newcomers, ...followUps.filter(pr => !pr.first_time_contributor)].slice(0, 5);
  const summary = [
    '# 待跟进 PR 周报',
    '',
    `- 仓库为 [${repository}](https://github.com/${repository})。`,
    `- 统计周期为 ${beijingTime(period.start)}（含）至 ${beijingTime(period.end)}（不含），北京时间。`,
    `- 开放 PR 快照采集完成于 ${beijingTime(snapshotAt)}（北京时间）。`,
    '',
    '## 优先跟进',
    '',
    ...(priorityItems.length
      ? priorityItems.map(pr => renderPriority(repository, pr, firstContributorLabel))
      : ['当前没有符合条件的待跟进 PR。']),
    '',
    '## 本周动态',
    '',
    `新建 Issue **${activity.new_issues}** 个，新建 PR **${activity.new_prs}** 个。`,
  ];
  if (activity.new_issues === 0 && activity.new_prs === 0) summary.push('本周没有新开的 Issue 或 PR。');
  summary.push('', `[在 GitHub 核对新建 Issue](${activityLinks.issues}) · [在 GitHub 核对新建 PR](${activityLinks.prs})`);
  summary.push('', '## 待跟进 PR', '', `长期未更新的非草稿 PR **${overdue}** 个，首次贡献者的开放 PR **${newcomers.length}** 个，去重后 **${followUps.length}** 个。`);
  const details = followUps.length ? [
    '',
    '长期未更新以距 GitHub 最后更新满 14 × 24 小时为准。首次贡献者沿用 GitHub 作者关系，包含仍开放的草稿。',
    ...(firstContributorLabel ? [`本期也采用仓库的 ${markdownCell(firstContributorLabel)} 标签识别首次贡献者。`] : []),
    '',
    '| PR | 标题 | 作者 | 作者关系 | 草稿 | 创建时间（UTC） | 更新时间（UTC） | 静置天数 | 跟进原因 |',
    '| --- | --- | --- | --- | --- | --- | --- | ---: | --- |',
    ...followUps.map(pr => renderRow(repository, pr, firstContributorLabel)),
  ] : [];
  const data = {
    repository,
    periodStart: beijingTime(period.start),
    periodEnd: beijingTime(period.end),
    snapshotAt: beijingTime(snapshotAt),
    firstContributorLabel,
    counts: { issues: activity.new_issues, prs: activity.new_prs, overdue, newcomers: newcomers.length },
    activityLinks,
    priority: priorityItems.map(pr => pr.number),
    rows: followUps.map(pr => ({
      number: pr.number,
      url: pullRequestUrl(repository, pr),
      title: pr.title ?? '标题未知',
      author: pr.author ?? null,
      isDraft: pr.is_draft ?? null,
      updatedAt: pr.updated_at,
      idleDays: pr.idle_days,
      overdue: Boolean(pr.stale_non_draft),
      newcomer: Boolean(pr.first_time_contributor),
      newcomerSource: pr.first_contributor_source ?? null,
      action: suggestedAction(pr),
    })),
  };
  return { markdown: [...summary, ...details, ''].join('\n'), summary: [...summary, ''].join('\n'), data };
}
