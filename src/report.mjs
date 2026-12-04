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

function beijingTime(date) {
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

function renderRow(repository, pr) {
  if (!Number.isSafeInteger(pr.number) || pr.number < 1) {
    throw new Error('AVA returned an invalid pull request number.');
  }
  const href = `https://github.com/${repository}/pull/${pr.number}`;
  const originalLink = pr.html_url?.toLowerCase() === href.toLowerCase() ? pr.html_url : href;
  const draft = { true: '是', false: '否' }[pr.is_draft] ?? '未知';
  const reasons = [];
  if (pr.stale_non_draft) reasons.push('长期未更新');
  if (pr.first_time_contributor) reasons.push('首次贡献者');
  return `| [#${pr.number}](${originalLink}) | ${markdownCell(pr.title)} | ${markdownCell(pr.author)} | ${markdownCell(pr.author_association)} | ${draft} | ${markdownCell(pr.created_at)} | ${markdownCell(pr.updated_at)} | ${pr.idle_days} | ${reasons.join('、')} |`;
}

export function renderReport({ repository, period, snapshotAt, activity, followUps }) {
  const overdue = followUps.filter(pr => pr.stale_non_draft).length;
  const newcomers = followUps.filter(pr => pr.first_time_contributor).length;
  const summary = [
    '# 待跟进 PR 周报',
    '',
    `- 仓库为 [${repository}](https://github.com/${repository})。`,
    `- 统计周期为 ${beijingTime(period.start)}（含）至 ${beijingTime(period.end)}（不含），北京时间。`,
    `- 开放 PR 快照采集完成于 ${beijingTime(snapshotAt)}（北京时间）。`,
    '',
    '## 本周动态',
    '',
    `新建 Issue **${activity.new_issues}** 个，新建 PR **${activity.new_prs}** 个。`,
  ];
  if (activity.new_issues === 0 && activity.new_prs === 0) summary.push('本周没有新开的 Issue 或 PR。');
  summary.push('', '## 待跟进 PR', '', `长期未更新的非草稿 PR **${overdue}** 个，首次贡献者的开放 PR **${newcomers}** 个，去重后 **${followUps.length}** 个。`);
  const details = [];
  if (followUps.length) {
    details.push(
      '长期未更新以距 GitHub 最后更新满 14 × 24 小时为准。首次贡献者沿用 GitHub 作者关系，包含仍开放的草稿。',
      '',
      '| PR | 标题 | 作者 | 作者关系 | 草稿 | 创建时间（UTC） | 更新时间（UTC） | 静置天数 | 跟进原因 |',
      '| --- | --- | --- | --- | --- | --- | --- | ---: | --- |',
      ...followUps.map(pr => renderRow(repository, pr)),
    );
  } else {
    details.push('当前没有符合条件的待跟进 PR。');
  }
  return { markdown: [...summary, '', ...details, ''].join('\n'), summary: [...summary, '', ...(followUps.length ? [] : details), ''].join('\n') };
}
