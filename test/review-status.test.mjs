import assert from 'node:assert/strict';
import test from 'node:test';
import { collectPriorityReviews, evaluateReviewState } from '../src/review-status.mjs';

const base = 'https://github.com/owner/project/pull/17';
const user = (id, login, type = 'User') => ({ id, login, type });
const author = user(20, 'contributor');
const reviewer = user(21, 'maintainer');
const bot = user(22, 'example[bot]', 'Bot');
const head = 'new-head';
const openPull = overrides => ({
  number: 17, state: 'open', draft: false, user: author, head: { sha: head },
  requested_reviewers: [], requested_teams: [], comments: 0, ...overrides,
});
const review = (id, state, account = reviewer, commit = head) => ({
  id, state, user: account, commit_id: commit,
});

test('uses submitted human reviews and pending requests as separate evidence', () => {
  const requests = { requested_reviewers: [reviewer], requested_teams: [{ slug: 'core' }] };
  const first = evaluateReviewState(base, openPull(requests), [
    review(100, 'APPROVED', bot),
    review(101, 'COMMENTED', author),
    review(102, 'PENDING'),
  ]);
  assert.equal(first.status, '等待首轮人工审阅');
  assert.deepEqual(first.evidence.map(item => item.url), [base]);

  const approved = evaluateReviewState(base, openPull({
    ...requests, labels: [{ name: 'needs-1-more-lgtm' }],
  }), [review(105, 'APPROVED'), review(106, 'COMMENTED')]);
  assert.equal(approved.status, '已有人工批准，仍待审阅');
  assert.match(approved.action, /1 次 LGTM.*maintainer、core/);
  assert.deepEqual(approved.evidence.map(item => item.url), [base + '#pullrequestreview-105', base]);
  assert.equal(evaluateReviewState(base, openPull({}), []).status, '未见正式人工审阅');
});

test('separates modification requests, previous commits, and dismissed approvals', () => {
  const changes = evaluateReviewState(base, openPull({}), [
    review(201, 'APPROVED'), review(202, 'CHANGES_REQUESTED'),
  ]);
  assert.equal(changes.status, '已有修改请求');
  assert.equal(changes.evidence[0].url, base + '#pullrequestreview-202');
  assert.equal(evaluateReviewState(base, openPull({}), [
    review(203, 'APPROVED', reviewer, 'old-head'),
  ]).status, '已有旧提交的审阅结论');
  assert.equal(evaluateReviewState(base, openPull({}), [
    review(204, 'APPROVED', reviewer, null),
  ]).status, '审阅对应提交待核实');
  assert.equal(evaluateReviewState(base, openPull({}), [
    review(205, 'APPROVED'), review(206, 'DISMISSED'),
  ]).status, '已有审阅被撤销');
  assert.equal(evaluateReviewState(base, openPull({ draft: true }), [review(207, 'APPROVED')]).status, '草稿待就绪');
  assert.equal(evaluateReviewState(base, openPull({ state: 'closed', merged: true }), []).status, '已合入');
});

test('paginates complete reviews and keeps an original link on partial failure', async () => {
  const calls = [];
  const request = async url => {
    calls.push(url);
    if (url.endsWith('/18')) return new Response(null, { status: 404 });
    if (url.includes('/18/reviews')) return Response.json([]);
    if (url.includes('page=2')) return Response.json([review(302, 'APPROVED')]);
    if (url.includes('/reviews')) {
      return Response.json([], { headers: { Link: '<page=2>; rel="next"' } });
    }
    return Response.json(openPull({}));
  };
  const statuses = await collectPriorityReviews('owner/project', [{ number: 17 }, { number: 18 }], '', request);
  assert.equal(statuses.get(17).status, '已有人工批准');
  assert.equal(statuses.get(17).evidence[0].url, base + '#pullrequestreview-302');
  assert.equal(statuses.get(18).status, '审阅状态待核实');
  assert.equal(statuses.get(18).evidence[0].url, 'https://github.com/owner/project/pull/18');
  const count = calls.length;
  assert.equal((await collectPriorityReviews('owner/project', [], '', request)).size, 0);
  assert.equal(calls.length, count);
});


test('prioritizes confirmed conflicts and keeps review evidence independent', async () => {
  const cases = {
    17: { mergeable: false, mergeable_state: 'dirty' },
    18: { mergeable: null, mergeable_state: 'unknown' },
    19: { mergeable: true, mergeable_state: 'blocked' },
    20: { mergeable: false, mergeable_state: 'dirty' },
    21: { mergeable: false, mergeable_state: 'dirty', draft: true },
  };
  const request = async url => {
    const number = Number(url.match(/\/pulls\/(\d+)/)?.[1]);
    if (url.includes('/reviews')) {
      return number === 20 ? new Response(null, { status: 503 }) : Response.json([review(401, 'APPROVED')]);
    }
    return Response.json(openPull({ number, ...cases[number] }));
  };
  const result = await collectPriorityReviews('owner/project', Object.keys(cases).map(number => ({ number: Number(number) })), '', request, async () => {});
  assert.equal(result.get(17).status, '已有人工批准');
  assert.equal(result.get(17).blocker, '存在合并冲突');
  assert.match(result.get(17).action, /先在原帖定位冲突/);
  assert.deepEqual(result.get(17).evidence.map(item => item.url), [
    base + '#pullrequestreview-401', 'https://api.github.com/repos/owner/project/pulls/17',
  ]);
  assert.equal(result.get(18).blocker, undefined);
  assert.equal(result.get(18).mergePending, true);
  assert.equal(result.get(19).blocker, undefined);
  assert.equal(result.get(20).status, '审阅状态待核实');
  assert.equal(result.get(20).blocker, '存在合并冲突');
  assert.equal(result.get(21).status, '草稿待就绪');
  assert.equal(result.get(21).blocker, undefined);
});
