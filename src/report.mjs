import { buildOutcomes, describeOutcomes, pickNext } from './outcomes.mjs';
import { buildWeeklyBrief } from './weekly-brief.mjs';
import { selectCandidates, selectPriority, sharedActions, unverified } from './priority.mjs';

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

export function withWeekParameters(sql, period) {
  return sql.replaceAll('{{WEEK_START_UTC}}', sqlTime(period.start))
    .replaceAll('{{WEEK_END_UTC}}', sqlTime(period.end));
}

export function withFollowUpParameters(sql, period, snapshotAt, firstContributorLabel = '') {
  return withWeekParameters(sql, period).replaceAll('{{SNAPSHOT_UTC}}', sqlTime(snapshotAt))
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
    const contributor = pr.newcomer_opened_this_week ? '本期新开的首次贡献者' : '首次贡献者';
    reasons.push(pr.first_contributor_source === 'label'
      ? `${contributor}（仓库标签 ${markdownCell(firstContributorLabel)}）`
      : contributor);
  }
  if (pr.stale_non_draft) reasons.push(pr.reached_threshold_this_week ? '本期满 14 天未更新' : '长期未更新');
  return reasons.join('、');
}

function suggestedAction(pr) {
  if (pr.first_time_contributor) {
    if (pr.is_draft) return '欢迎贡献者，确认草稿转为可评审状态还需要哪些帮助。';
    return pr.newcomer_opened_this_week
      ? '确认是否已有首轮反馈，缺少下一步时在原帖补充。'
      : '回看讨论，确认贡献者是否已收到明确的下一步。';
  }
  return pr.reached_threshold_this_week
    ? '确认是否还需评审，并在原帖约定下一步。'
    : '回看最新讨论，确认下一步和跟进人。';
}

function renderPriority(repository, pr, firstContributorLabel, review, action) {
  const line = `- [#${pr.number}](${pullRequestUrl(repository, pr)}) ${markdownCell(pr.title)} — **${reasonsFor(pr, firstContributorLabel)}**，静置 ${pr.idle_days} 天。`;
  if (!review) return line + action;
  const evidence = review.evidence.map(link => `[${link.label}](${link.url})`).join(' · ');
  const blocker = review.blocker ? ` **${review.blocker}**。` : review.mergePending ? ' 合并状态待确认。' : '';
  const note = review.discussion;
  const context = note
    ? `\n  - [普通评论摘录](${note.url}) · ${beijingTime(new Date(note.at))}（北京时间） · ${note.progress}。\n`
      + note.excerpts.map(text => '    - ' + markdownCell(text)).join('\n')
    : review.discussionUnavailable ? '\n  - 普通评论未核齐，请回到原帖确认。' : '';
  const next = review.nextStep && !review.blocker ? ' · ' + review.nextStep : '';
  return `${line} **${review.status}${next}**。${blocker}${action} ${evidence}${context}`;
}

function briefLines(brief) {
  const lines = ['## 本周变化', '', brief.text, ''];
  const groups = brief.groups.filter(group => group.items.length);
  if (groups.length) {
    lines.push(brief.mergeRule, '');
    for (const group of groups) {
      const item = group.items[0];
      lines.push(`- **${group.label}** · 最近合入 [#${item.number}](${item.url}) ${markdownCell(item.title)}`);
    }
    lines.push('');
  }
  if (brief.issues.length) {
    lines.push('### 新增 Issue', '', brief.issueRule, '', ...brief.issues.map(issue =>
      `- [#${issue.number}](${issue.url}) ${markdownCell(issue.title)} · ${issue.state}`), '');
  }
  return lines;
}

function renderRow(repository, pr, firstContributorLabel) {
  const draft = { true: '是', false: '否' }[pr.is_draft] ?? '未知';
  return `| [#${pr.number}](${pullRequestUrl(repository, pr)}) | ${markdownCell(pr.title)} | ${markdownCell(pr.author)} | ${markdownCell(pr.author_association)} | ${draft} | ${markdownCell(pr.created_at)} | ${markdownCell(pr.updated_at)} | ${pr.idle_days} | ${reasonsFor(pr, firstContributorLabel)} |`;
}

export function githubDateQualifier(event, start, end) {
  // GitHub's range includes its last second, while the report's end is exclusive.
  const firstSecond = start.toISOString().slice(0, 19) + 'Z';
  const lastSecond = new Date(end.getTime() - 1000).toISOString().slice(0, 19) + 'Z';
  return `${event}:${firstSecond}..${lastSecond}`;
}

export function githubActivityLinks(repository, period) {
  const created = githubDateQualifier('created', period.start, period.end);
  const merged = githubDateQualifier('merged', period.start, period.end);
  const base = `https://github.com/${repository}`;
  const search = (path, q) => `${base}/${path}?${new URLSearchParams({ q })}`;
  return {
    issues: search('issues', `is:issue ${created}`),
    prs: search('pulls', `is:pr ${created}`),
    merged: search('pulls', `is:pr is:merged ${merged}`),
  };
}

function renderHighlightLines(repository, entries, headingLevel) {
  return entries.flatMap(entry => [
    '',
    `${headingLevel} [#${entry.number} ${markdownCell(entry.heading)}](${pullRequestUrl(repository, entry)})`,
    '',
    `- **改了什么**　${markdownCell(entry.change)}`,
    `- **谁会受益**　${markdownCell(entry.impact)}`,
    `- **验证范围**　${markdownCell(entry.validation)}`,
    `- ${entry.sources.map(source => `[${markdownCell(source.label)}](${source.url})`).join(' · ')}`,
  ]);
}

export function renderHighlightsArchive(editions) {
  const sections = editions.flatMap(edition => [
    '',
    `## ${markdownCell(edition.repository)} · ${markdownCell(edition.weekEnd)} 周报`,
    ...renderHighlightLines(edition.repository, edition.entries, '###'),
  ]);
  return ['# 合入 PR 精选归档', '', '按北京时间的周报结束日查看。', ...sections, ''].join('\n');
}

export function renderReport({
  repository, period, snapshotAt, activity, followUps, firstContributorLabel = '',
  candidates = selectCandidates(followUps), reviews = new Map(), activityAudit, mergedRecords, highlights = [],
}) {
  const activityLinks = githubActivityLinks(repository, period);
  const outcomes = activityAudit && buildOutcomes(activityAudit, JSON.parse(activity.pr_records), mergedRecords);
  const priorityItems = selectPriority(candidates, reviews);
  const focus = pickNext(priorityItems, reviews);
  const actionFor = pr => reviews.get(pr.number)?.action ?? suggestedAction(pr);
  const shared = sharedActions(priorityItems.map(pr => ({ number: pr.number, action: actionFor(pr) })));
  const groupLabel = index => shared.length > 1 ? '共同建议 ' + (index + 1) : '共同建议';
  const advice = shared.flatMap(({ action, numbers }, index) => [
    `**${groupLabel(index)}** · ${numbers.map(n => '`#' + n + '`').join('、')}  `,
    markdownCell(action), '',
  ]);
  const pending = candidates.filter(pr => unverified(reviews.get(pr.number))).length;
  const priorityNote = candidates.length
    ? `从 ${followUps.length} 条待跟进 PR 中选取 ${candidates.length} 条候选，结合审阅、冲突和讨论列出 ${priorityItems.length} 条。`
      + (pending ? `其中 ${pending} 条候选的审阅状态待核实。` : '')
    : '';
  const priorityEmpty = candidates.length ? '候选 PR 均已关闭或合入，请查看完整清单。' : '当前没有符合条件的待跟进 PR。';
  const createdAt = new Date(activityAudit?.repositoryCreatedAt);
  const coverage = createdAt > period.start
    ? `仓库于 ${beijingTime(createdAt)}（北京时间）建立，本期只覆盖建仓后的时段。`
    : '';
  const brief = [];
  if (coverage) brief.push(coverage, '');
  if (focus) brief.push(`**建议先看 [#${focus.number}](https://github.com/${repository}/pull/${focus.number})** · ${focus.reason}。`, '');
  const weeklyBrief = activityAudit && activity.issue_records
    ? buildWeeklyBrief(repository, JSON.parse(activity.issue_records), mergedRecords, activity.new_prs) : null;
  if (weeklyBrief) brief.push(...briefLines(weeklyBrief));
  if (outcomes) {
    const { mergeText, snapshotText } = describeOutcomes(outcomes);
    brief.push('## 新开 PR 去向', '', mergeText, '', snapshotText, '');
    if (outcomes.groups.some(group => group.key === 'unverified')) {
      brief.push('有 PR 的状态或时间未能在两次读取中核齐，已单列为「状态待核」。', '');
    }
  }
  const weeklyMerged = mergedRecords && {
    count: mergedRecords.length,
    recent: mergedRecords.slice(0, 5).map(pr => ({
      number: pr.number,
      title: pr.title ?? '标题未知',
      url: pullRequestUrl(repository, pr),
      mergedAt: beijingTime(new Date(pr.merged_at)),
      mergedAtUtc: pr.merged_at,
    })),
  };
  const overdue = followUps.filter(pr => pr.stale_non_draft).length;
  const newcomers = followUps.filter(pr => pr.first_time_contributor).length;
  const currentWeek = {
    reachedThreshold: followUps.filter(pr => pr.reached_threshold_this_week).length,
    newcomerOpened: followUps.filter(pr => pr.newcomer_opened_this_week).length,
  };
  const summary = [
    '# 待跟进 PR 周报',
    '',
    `- 仓库为 [${repository}](https://github.com/${repository})。`,
    `- 统计周期为 ${beijingTime(period.start)}（含）至 ${beijingTime(period.end)}（不含），北京时间。`,
    `- 开放 PR 快照采集完成于 ${beijingTime(snapshotAt)}（北京时间）。`,
    '',
    ...brief,
    '## 优先跟进',
    '',
    `截至采集时仍开放的 PR 中，本期满 14 天未更新的非草稿 PR **${currentWeek.reachedThreshold}** 个，本期新开的首次贡献者 PR **${currentWeek.newcomerOpened}** 个。`,
    '',
    ...(priorityNote ? [priorityNote, ''] : []),
    ...advice,
    ...(priorityItems.length
      ? priorityItems.map(pr => {
        const index = shared.findIndex(group => group.numbers.includes(pr.number));
        const action = index < 0 ? markdownCell(actionFor(pr)) : `见${groupLabel(index)}。`;
        return renderPriority(repository, pr, firstContributorLabel, reviews.get(pr.number), action);
      })
      : [priorityEmpty]),
    '',
    '## 本周动态',
    '',
    `新建 Issue **${activity.new_issues}** 个，新建 PR **${activity.new_prs}** 个。`,
  ];
  if (activity.new_issues === 0 && activity.new_prs === 0) summary.push('本周没有新开的 Issue 或 PR。');
  if (activityAudit) summary.push('', '新增 Issue 和 PR 已按编号和创建时间与 GitHub 对账。');
  summary.push('', `[在 GitHub 核对新建 Issue](${activityLinks.issues}) · [在 GitHub 核对新建 PR](${activityLinks.prs})`);
  if (highlights.length) summary.push('', '### 本周值得看', ...renderHighlightLines(repository, highlights, '####'));
  if (weeklyMerged) {
    summary.push('', '### 本周合入', '');
    summary.push(weeklyMerged.count ? `本周合入 **${weeklyMerged.count}** 个 PR。` : '本周没有合入 PR。');
    if (activityAudit?.mergedPullRequests) summary.push('合入记录已按 PR 编号和时间与 GitHub 对账。');
    if (weeklyMerged.recent.length) {
      if (weeklyMerged.count > weeklyMerged.recent.length) summary.push(`以下是最近合入的 ${weeklyMerged.recent.length} 条。`);
      summary.push('', ...weeklyMerged.recent.map(pr =>
        `- [#${pr.number}](${pr.url}) ${markdownCell(pr.title)} · ${pr.mergedAt}（北京时间）`));
    }
    summary.push('', `[在 GitHub 核对本周合入的 PR](${activityLinks.merged})`);
  }
  summary.push('', '## 待跟进 PR', '', `长期未更新的非草稿 PR **${overdue}** 个，首次贡献者的开放 PR **${newcomers}** 个，去重后 **${followUps.length}** 个。`);
  const details = followUps.length ? [
    '',
    '长期未更新以距 GitHub 最后更新满 14 × 24 小时为准。首次贡献者沿用 GitHub 作者关系，包含仍开放的草稿。',
    ...(firstContributorLabel ? [`本期也采用仓库的 ${markdownCell(firstContributorLabel)} 标签识别首次贡献者。`] : []),
    '',
    '| PR | 标题 | 作者 | 作者关系 | 草稿 | 创建时间（UTC） | 更新时间（UTC） | 静置天数 | 跟进原因 |',
    '| --- | --- | --- | --- | --- | --- | --- | ---: | --- |',
    ...followUps.map(pr => renderRow(repository, pr, firstContributorLabel)),
  ] : [];
  if (weeklyBrief && mergedRecords.length) {
    details.push('', '## 合入分类明细', '', weeklyBrief.mergeRule);
    for (const { label, items } of weeklyBrief.groups) {
      if (!items.length) continue;
      details.push('', '<details>', `<summary>${label}（${items.length}）</summary>`, '',
        ...items.map(item => `- [#${item.number}](${item.url}) ${markdownCell(item.title)} · ${item.basis}`),
        '', '</details>');
    }
  }
  if (outcomes && (outcomes.opened || outcomes.merged)) {
    details.push('', '## PR 去向明细', '',
      '时间为北京时间。合入项显示合入时间，关闭未合入项显示关闭时间，其余显示创建时间。仍开放含草稿，不能据此判断是否收到过评审。');
    for (const group of [...outcomes.groups, outcomes.earlier]) {
      if (!group.items.length) continue;
      details.push('', '<details>', `<summary>${group.label}（${group.items.length}）</summary>`, '',
        ...group.items.map(item => `- [#${item.number}](${item.url}) ${markdownCell(item.title)} · ${beijingTime(new Date(item.time))}`),
        '', '</details>');
    }
  }
  const data = {
    repository,
    periodStart: beijingTime(period.start),
    periodEnd: beijingTime(period.end),
    snapshotAt: beijingTime(snapshotAt),
    firstContributorLabel,
    counts: { issues: activity.new_issues, prs: activity.new_prs, overdue, newcomers },
    currentWeek,
    activityLinks,
    ...(coverage ? { coverage } : {}),
    ...(focus ? { focus } : {}),
    ...(outcomes ? { outcomes: { ...outcomes, ...describeOutcomes(outcomes) } } : {}),
    ...(weeklyMerged ? { weeklyMerged } : {}),
    ...(weeklyBrief ? { weeklyBrief } : {}),
    ...(highlights.length ? { highlights: highlights.map(entry => ({ ...entry, url: pullRequestUrl(repository, entry) })) } : {}),
    ...(activityAudit ? { activityAudit } : {}),
    priority: priorityItems.map(pr => pr.number),
    ...(shared.length ? { sharedActions: shared } : {}),
    priorityCandidates: candidates.map(pr => pr.number),
    priorityNote,
    ...(!priorityItems.length ? { priorityEmpty } : {}),
    rows: followUps.map(pr => ({
      number: pr.number,
      url: pullRequestUrl(repository, pr),
      title: pr.title ?? '标题未知',
      author: pr.author ?? null,
      isDraft: pr.is_draft ?? null,
      updatedAt: pr.updated_at,
      idleDays: pr.idle_days,
      overdue: Boolean(pr.stale_non_draft),
      reachedThresholdThisWeek: Boolean(pr.reached_threshold_this_week),
      newcomer: Boolean(pr.first_time_contributor),
      newcomerOpenedThisWeek: Boolean(pr.newcomer_opened_this_week),
      newcomerSource: pr.first_contributor_source ?? null,
      review: reviews.get(pr.number) ?? null,
      action: actionFor(pr),
    })),
  };
  return { markdown: [...summary, ...details, ''].join('\n'), summary: [...summary, ''].join('\n'), data };
}
