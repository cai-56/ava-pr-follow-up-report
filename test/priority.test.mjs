import assert from 'node:assert/strict';
import test from 'node:test';
import { selectCandidates, selectPriority } from '../src/priority.mjs';
import { renderReport, reportPeriod } from '../src/report.mjs';
import { collectPriorityReviews } from '../src/review-status.mjs';
import { latestDiscussion } from '../src/discussion.mjs';

const row = number => ({
  number, title: 'Change ' + number, stale_non_draft: true, reached_threshold_this_week: true,
  is_draft: false, idle_days: 22, author_is_bot: false,
});
const note = (status, extra = {}) => ({ status, action: '查看原帖', evidence: [], ...extra });
const render = (followUps, reviews) => {
  const snapshotAt = new Date('2026-12-16T03:41:00Z');
  return renderReport({
    repository: 'owner/project', snapshotAt, period: reportPeriod(snapshotAt),
    activity: { new_issues: 0, new_prs: 0 }, followUps, reviews,
  });
};
const ids = rows => rows.map(pr => pr.number);

test('uses evidence from candidate 12, caps enrichment and keeps all rows in the original order', async () => {
  const numbers = [4295, 4331, 4315, 3970, 4415, 4420, 4421, 4426, 3193, 4430, 3981, 3626, 9999];
  const rows = numbers.map(row);
  rows[4].author_is_bot = true;
  const candidates = selectCandidates(rows);
  assert.deepEqual(ids(candidates), numbers.slice(0, 12));
  const calls = [];
  let active = 0, maxActive = 0;
  const request = async url => {
    const number = Number(url.match(/\/pulls\/(\d+)/)[1]);
    calls.push(number);
    maxActive = Math.max(maxActive, ++active);
    await Promise.resolve();
    active--;
    if (url.includes('/reviews')) {
      return Response.json(number === 3626 ? [99, 100, 101].map((id, i) => ({
        id, state: 'APPROVED', commit_id: 'current', user: { type: 'User', id: i === 2 ? 3 : 2 },
      })) : []);
    }
    return Response.json({
      number, state: 'open', draft: false, comments: 0, user: { id: 1 }, head: { sha: 'current' },
      requested_reviewers: [{ type: 'User', login: 'maintainer' }], requested_teams: [],
      mergeable: number !== 3626, mergeable_state: number === 3626 ? 'dirty' : 'clean',
    });
  };
  const reviews = await collectPriorityReviews('owner/project', candidates, '', request);
  assert.equal(calls.length, 24);
  assert.ok(maxActive <= 8);
  assert.ok(!calls.includes(9999));
  const { data, markdown } = render(rows, reviews);
  assert.deepEqual(data.priority, [3626, 4295, 4331, 4315, 3970]);
  assert.equal(data.focus.number, data.priority[0]);
  assert.match(data.focus.reason, /已有人工批准.*合并冲突/);
  assert.match(markdown, /12 条候选.*5 条/);
  assert.match(markdown, /pullrequestreview-100.*pullrequestreview-101/);
  assert.doesNotMatch(markdown, /pullrequestreview-99/);
  assert.deepEqual(data.priorityCandidates, numbers.slice(0, 12));
  assert.deepEqual(ids(data.rows), numbers);
  assert.equal(data.rows[4].review.status, '等待首轮人工审阅');
  assert.equal(data.rows.at(-1).review, null);
});

test('protects newcomers and current feedback, keeps actionable bot PRs and distinguishes pending merges', () => {
  const rows = [1, 2, 3, 4, 5, 6, 7, 8].map(row);
  rows[1].author_is_bot = true;
  rows[6].newcomer_opened_this_week = true;
  const reviews = new Map([
    [1, note('已有旧提交的审阅结论')],
    [2, note('已有修改请求')],
    [3, note('已有人工批准', { mergePending: true })],
    [4, note('已有人工批准，仍待审阅', { blocker: '存在合并冲突' })],
    [5, note('已请求正式审阅', { nextStep: '核对改动' })],
    [6, note('已有人工批准')],
    [7, note('草稿待就绪')],
    [8, note('等待首轮人工审阅')],
  ]);
  assert.deepEqual(ids(selectPriority(selectCandidates(rows), reviews)), [7, 2, 4, 5, 6]);
  assert.equal(render(rows, reviews).data.focus.number, 7);
  rows[6].newcomer_opened_this_week = false;
  assert.equal(render(rows, reviews).data.focus.number, 2);
});

test('excludes closed and merged candidates and never promotes missing data to first action', () => {
  const rows = [1, 2, 3, 4].map(row);
  const reviews = new Map([[1, note('已合入')], [2, note('已关闭')], [3, note('审阅状态待核实')], [4, note('等待首轮人工审阅')]]);
  const { data } = render(rows, reviews);
  assert.deepEqual(data.priority, [4, 3]);
  assert.equal(data.focus.number, 4);
  assert.match(data.priorityNote, /1 条候选的审阅状态待核实/);
  assert.equal(render(rows.slice(0, 3), reviews).data.focus, undefined);
  const finished = render(rows.slice(0, 2), reviews);
  assert.deepEqual(finished.data.priority, []);
  assert.match(finished.markdown, /候选 PR 均已关闭或合入/);
  assert.equal(finished.data.rows.length, 2);
});

test('an explicitly automated report under a user login cannot displace a real suggestion', () => {
  const comment = { id: 1, user: { type: 'User', login: 'reviewer', id: 2 }, created_at: '2026-12-11T00:00:00Z', body: '请补充测试。' };
  const automated = { ...comment, id: 2, body: '## 自动 PR 质量评估 · CI 更新\n建议修改。' };
  const discussion = latestDiscussion('https://github.com/owner/repo/pull/7', { user: { id: 1 } }, [comment, automated]);
  assert.equal(discussion.url, 'https://github.com/owner/repo/pull/7#issuecomment-1');
});

test('shared advice appears once even for separated PRs, keeping their order, evidence and individual actions', () => {
  const rows = [1, 2, 3, 4, 5, 6].map(row);
  const actions = ['先解决冲突。', '查看最新回复。', '先解决冲突。', '确认复审时间。', '查看最新回复。', '确认复审时间。'];
  const reviews = new Map(rows.map(({ number }, i) => [number, note('已有人工批准', {
    action: actions[i], evidence: [{ label: '批准', url: 'https://github.com/owner/project/pull/' + number + '#review-' + number }],
  })]));
  const { data, markdown, summary } = render(rows, reviews);
  assert.deepEqual(data.priority, [1, 2, 3, 4, 5]);
  assert.deepEqual(data.sharedActions, [
    { action: actions[0], numbers: [1, 3] }, { action: actions[1], numbers: [2, 5] },
  ]);
  assert.equal(data.focus.action, actions[0]);
  assert.deepEqual(data.rows.map(pr => pr.action), actions);
  for (const text of [markdown, summary]) {
    assert.ok(text.indexOf('建议先看') < text.indexOf('## 优先跟进'));
    for (const action of new Set(actions)) assert.equal(text.split(action).length, 2);
    assert.deepEqual([...text.matchAll(/#review-(\d+)/g)].map(m => Number(m[1])), data.priority);
    assert.match(text, /共同建议 1.*`#1`、`#3`/);
    assert.match(text, /共同建议 2.*`#2`、`#5`/);
  }
  const unique = render(rows.slice(0, 2), reviews);
  assert.equal(unique.data.sharedActions, undefined);
  assert.doesNotMatch(unique.markdown, /共同建议/);
  assert.equal(unique.markdown.split(actions[0]).length, 2);
});
