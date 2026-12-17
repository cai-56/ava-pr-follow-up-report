import { selectPriority, unverified } from './priority.mjs';

// The two weekly totals refer to overlapping sets. Intersect them by PR
// number, and keep current status separate from events inside the week.
const labels = {
  open: '仍开放',
  sameWeek: '当周合入',
  later: '周后合入',
  closed: '关闭未合入',
  unverified: '状态待核',
};

export function buildOutcomes(audit, createdRecords, mergedRecords) {
  const created = new Map(createdRecords.map(row => [row.number, row.title]));
  const groups = Object.fromEntries(Object.entries(labels).map(([key, label]) => [key, { key, label, items: [] }]));
  const item = (number, title, time) => ({
    number, title: title || '标题未知', url: `https://github.com/${audit.repository}/pull/${number}`, time,
  });

  for (const { number, outcome, createdAt, mergedAt, closedAt } of audit.pullRequests.events) {
    groups[outcome].items.push(item(number, created.get(number), mergedAt || closedAt || createdAt));
  }
  const earlier = mergedRecords.filter(row => !created.has(row.number))
    .map(row => item(row.number, row.title, row.merged_at));
  return {
    groups: Object.values(groups).filter(group => group.key !== 'unverified' || group.items.length),
    earlier: { key: 'earlier', label: '往周提交、本周合入', items: earlier },
    opened: createdRecords.length,
    merged: mergedRecords.length,
  };
}

export function describeOutcomes({ groups, earlier, opened, merged }) {
  const prior = earlier.items.length;
  const mergeText = merged
    ? `本周合入的 ${merged} 条 PR 中，${merged - prior} 条是本周新开，${prior} 条在本周之前提交。`
    : '本周没有合入 PR。';
  const snapshotText = opened
    ? `截至采集时，本周新开的 ${opened} 条 PR 中，${groups.map(g => g.label + ' ' + g.items.length + ' 条').join('，')}。`
    : '本周没有新开的 PR。';
  return { mergeText, snapshotText };
}

// Use the same order as the shortlist, even when called with unsorted rows.
export function pickNext(priority, reviews) {
  const [chosen] = selectPriority(priority, reviews);
  if (!chosen || unverified(reviews.get(chosen.number))) return null;
  const review = reviews.get(chosen.number);
  const why = chosen.newcomer_opened_this_week ? '本期新开的首次贡献者 PR'
    : chosen.reached_threshold_this_week ? '本期满 14 天未更新'
    : chosen.first_time_contributor ? '首次贡献者 PR' : `已静置 ${chosen.idle_days} 天`;
  return {
    number: chosen.number, reason: [why, review.status, !review.blocker && review.nextStep, review.discussion?.progress, review.blocker,
      review.mergePending ? '合并状态待确认' : null].filter(Boolean).join(' · '),
    action: review.action,
  };
}
