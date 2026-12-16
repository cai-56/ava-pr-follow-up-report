import assert from 'node:assert/strict';
import test from 'node:test';
import { beforeCreationReport, repositoryCreation } from '../src/collect-report.mjs';
import { verifyWeeklyActivity } from '../src/activity-audit.mjs';
import { buildOutcomes, describeOutcomes, pickNext } from '../src/outcomes.mjs';
import { renderReport, reportPeriod } from '../src/report.mjs';
import { collectPriorityReviews, evaluateReviewState } from '../src/review-status.mjs';

const repository = 'owner/project';
const period = reportPeriod(new Date('2026-12-09T10:42:00Z'));
const createdAt = '2026-11-29T16:00:00Z';
const boundary = '2026-12-06T16:00:00Z';
const early = '2026-12-06T15:59:59Z';
const open = { state: 'open', closedAt: null, mergedAt: null };
const records = [
  { number: 1, title: '<img> [example]', createdAt, ...open },
  { number: 2, createdAt, state: 'closed', closedAt: early, mergedAt: early },
  { number: 3, createdAt, state: 'closed', closedAt: boundary, mergedAt: boundary },
  { number: 4, createdAt, state: 'closed', closedAt: early, mergedAt: null },
];
const mergedRecords = [{ number: 2, merged_at: early }, { number: 8, merged_at: createdAt }];
function verify({ issues = [{ number: 9, createdAt }], prs = records, merges = mergedRecords,
  searchPrs = records, searchIssues = [{ number: 9, createdAt }] } = {}) {
  const activity = {
    new_issues: issues.length, issue_records: JSON.stringify(issues),
    new_prs: prs.length, pr_records: JSON.stringify(prs), merged_prs: merges.length,
  };
  const fetchImpl = async url => {
    const query = url.searchParams.get('q');
    const list = query.includes('is:issue') ? searchIssues : query.includes('is:merged') ? merges : searchPrs;
    const items = list.map(row => ({
      repository_url: 'https://api.github.com/repos/' + repository,
      number: row.number, created_at: row.createdAt, state: row.state, closed_at: row.closedAt,
      ...(!query.includes('is:issue') ? { pull_request: { merged_at: row.merged_at ?? row.mergedAt } } : {}),
    }));
    return Response.json({ total_count: items.length, incomplete_results: false, items });
  };
  return verifyWeeklyActivity({ repository, period, activity, mergedRecords: merges, fetchImpl });
}

test('separates this week’s openings from merges and keeps every original link', async () => {
  const audit = await verify();
  const outcomes = buildOutcomes(audit, records, mergedRecords);
  assert.deepEqual(outcomes.groups.map(group => [group.key, group.items[0].number]), [
    ['open', 1], ['sameWeek', 2], ['later', 3], ['closed', 4],
  ]);
  assert.equal(outcomes.earlier.items[0].number, 8);
  assert.equal(outcomes.groups[0].items[0].url, 'https://github.com/owner/project/pull/1');
  assert.match(describeOutcomes(outcomes).mergeText, /2 条 PR 中，1 条是本周新开，1 条在本周之前提交/);
  const { markdown, summary, data } = renderReport({
    repository, period, snapshotAt: new Date(), followUps: [], mergedRecords,
    activityAudit: { ...audit, repositoryCreatedAt: '2026-11-29T16:00:02Z' },
    activity: { new_issues: 1, new_prs: records.length, pr_records: JSON.stringify(records) },
  });
  assert.match(data.coverage, /建仓后/);
  assert.match(markdown, /&lt;img&gt;/);
  assert.doesNotMatch(markdown, /<img>/);
  assert.match(markdown, /本周新开的 4 条 PR 中/);
  assert.match(markdown, /往周提交、本周合入（1）/);
  assert.doesNotMatch(summary, /<details>/);
});

test('keeps verified creations but separates snapshot drift from still-open PRs', async () => {
  const searchPrs = records.map(row => row.number === 1 ? { ...row, state: 'closed', closedAt: early } : row);
  const audit = await verify({ searchPrs });
  const outcomes = buildOutcomes(audit, records, mergedRecords);
  assert.equal(outcomes.groups[0].items.length, 0);
  assert.equal(outcomes.groups.at(-1).key, 'unverified');
  assert.equal(outcomes.groups.at(-1).items[0].number, 1);
  assert.equal(audit.pullRequests.events.length, 4);
});

test('rejects one-second creation errors for both issues and PRs and inconsistent merges', async () => {
  const shifted = '2026-11-29T16:00:01Z';
  await assert.rejects(verify({ issues: [{ number: 9, createdAt: shifted }] }), /creation time mismatch.*#9/);
  await assert.rejects(verify({ prs: records.map(r => ({ ...r, createdAt: shifted })) }), /creation time mismatch.*#1/);
  await assert.rejects(verify({ merges: [] }), /outcome disagrees/);
});

test('works for nothing opened, including a week with only earlier submissions merged', async () => {
  const empty = { issues: [], searchIssues: [], prs: [], searchPrs: [] };
  const prior = buildOutcomes(await verify(empty), [], mergedRecords);
  assert.equal(prior.earlier.items.length, 2);
  assert.match(describeOutcomes(prior).snapshotText, /没有新开/);
  const zero = buildOutcomes(await verify({ ...empty, merges: [] }), [], []);
  assert.equal(zero.opened + zero.merged, 0);
  assert.match(describeOutcomes(zero).mergeText, /没有合入/);
});

test('verifies repository identity and distinguishes no coverage from zero activity', async () => {
  const info = { full_name: repository, private: false, created_at: boundary };
  const built = await repositoryCreation(repository, '', async () => Response.json(info));
  const result = beforeCreationReport(repository, period, built);
  assert.equal(result.data.activityAudit.status, 'before-creation');
  assert.equal(result.data.counts, undefined);
  assert.match(result.markdown, /尚未建立/);
  assert.equal(beforeCreationReport(repository, period, new Date(early)), null);
  for (const bad of [{ private: true }, { full_name: 'other/project' }, { created_at: null }]) {
    await assert.rejects(repositoryCreation(repository, '', async () => Response.json({ ...info, ...bad })), /verify/);
  }
});

test('handles a pending merge check, a confirmed conflict and a request with no named reviewer', async () => {
  const base = 'https://github.com/owner/project/pull/17';
  const pull = { number: 17, state: 'open', draft: false, requested_reviewers: [], requested_teams: [],
    head: { sha: 'new' }, comments: 0, labels: [{ name: 'needs-1-more-lgtm' }] };
  const reviewer = { id: 2, login: 'test', type: 'User' };
  const review = evaluateReviewState(base, pull, [{ id: 300, user: reviewer, state: 'APPROVED', commit_id: 'new' }]);
  assert.match(review.action, /还需 1 次 LGTM.*未列出审阅人/);
  assert.equal(review.evidence[1].url, base);
  let reads = 0;
  const request = async url => url.includes('/reviews') ? Response.json([]) :
    Response.json({ ...pull, mergeable: ++reads === 1 ? null : false, mergeable_state: 'dirty' });
  const reviews = await collectPriorityReviews(repository, [{ number: 17 }], '', request, async () => {});
  assert.equal(reads, 2);
  assert.equal(reviews.get(17).blocker, '存在合并冲突');
  reviews.set(18, review);
  const picks = [{ number: 17, idle_days: 20 }, { number: 18, idle_days: 19 }];
  assert.equal(pickNext(picks, reviews).number, 18);
  assert.equal(pickNext(picks, new Map()), null);
  reviews.set(18, { status: '已合入' });
  assert.equal(pickNext(picks, reviews).number, 17);
});
