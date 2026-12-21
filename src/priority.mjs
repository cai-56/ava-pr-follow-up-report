// Keep the same AVA ordering for ties. Only these candidates need GitHub enrichment.
const candidateLimit = 12;
const displayLimit = 5;

function cohort(pr) {
  if (pr.newcomer_opened_this_week) return 0;
  if (pr.reached_threshold_this_week) return 1;
  return pr.first_time_contributor ? 2 : 3;
}

export function selectCandidates(followUps) {
  return [...followUps].sort((a, b) => cohort(a) - cohort(b)).slice(0, candidateLimit);
}

function evidenceRank(review) {
  if (review?.status === '已有修改请求') return 0;
  const approved = review?.status === '已有人工批准' || review?.status === '已有人工批准，仍待审阅';
  if (approved && review.blocker) return 1;
  if (review?.nextStep) return 2;
  if (approved || review?.status === '已有人工审阅反馈') return 3;
  if (review?.blocker) return 4;
  if (review?.status === '已有旧提交的审阅结论') return 5;
  if (review?.status === '等待首轮人工审阅' || review?.status === '已请求正式审阅') return 6;
  return 7;
}

// A missing response is not evidence of a review, a clean merge or a conflict.
// Keep these rows as labelled fallbacks, never as the recommended first action.
export function unverified(review) {
  return !review || review.status === '审阅状态待核实' || review.status === '审阅对应提交待核实';
}

export function selectPriority(candidates, reviews) {
  return candidates
    .filter(pr => !['已合入', '已关闭'].includes(reviews.get(pr.number)?.status))
    .sort((a, b) => {
      const left = reviews.get(a.number);
      const right = reviews.get(b.number);
      return Number(unverified(left)) - Number(unverified(right))
        || cohort(a) - cohort(b)
        || evidenceRank(left) - evidenceRank(right)
        || Number(Boolean(a.author_is_bot)) - Number(Boolean(b.author_is_bot))
        || Number(Boolean(left?.mergePending)) - Number(Boolean(right?.mergePending));
    })
    .slice(0, displayLimit);
}

// Group only identical instructions on the displayed shortlist. Keep PRs in evidence order.
export function sharedActions(items) {
  const groups = new Map();
  for (const { number, action } of items) {
    if (!action?.trim()) continue;
    if (!groups.has(action)) groups.set(action, []);
    groups.get(action).push(number);
  }
  return [...groups].filter(([, numbers]) => numbers.length > 1)
    .map(([action, numbers]) => ({ action, numbers }));
}
