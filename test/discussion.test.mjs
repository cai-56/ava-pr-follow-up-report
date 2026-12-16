import assert from 'node:assert/strict';
import test from 'node:test';
import { latestDiscussion, withDiscussion } from '../src/discussion.mjs';
import { collectPriorityReviews, evaluateReviewState } from '../src/review-status.mjs';
import { pickNext } from '../src/outcomes.mjs';

const base = 'https://github.com/owner/project/pull/458';
const user = id => ({ id, type: 'User', login: 'user' + id });
const pull = { state: 'open', number: 458, draft: false, user: user(1), head: { sha: 'a'.repeat(40) },
  requested_reviewers: [], requested_teams: [], mergeable: true, comments: 1 };
const comment = (id, account, body) => ({
  id, user: user(account), body, created_at: '2026-12-0' + id + 'T00:00:00Z',
  html_url: 'https://example.com/untrusted',
});
const note = comment(2, 2, '合并前还需要处理几个边界问题。\n- 限制行数。\n- 避免拆分 emoji。\n- 统一字体测量。');
const original = evaluateReviewState(base, pull, []);
const head = at => ({ at, url: base + '/commits/' + pull.head.sha });

test('extracts three #458-style points without inferring a formal request from a conversation', () => {
  const discussion = latestDiscussion(base, pull, [note, comment(1, 1, 'please add testing')]);
  assert.deepEqual(discussion.excerpts, ['限制行数。', '避免拆分 emoji。', '统一字体测量。']);
  assert.equal(discussion.url, base + '#issuecomment-2');
  const result = withDiscussion(original, discussion, head('2026-12-01T07:10:00Z'));
  assert.equal(result.status, '未见正式人工审阅');
  assert.equal(result.nextStep, '待作者确认');
  assert.match(result.discussion.progress, /未见比评论更晚的提交/);
  assert.equal(result.evidence.some(x => x.label === '人工修改请求'), false);
  const waiting = evaluateReviewState(base, { ...pull, requested_reviewers: [user(7)] }, []);
  const picks = [{ number: 7, idle_days: 25 }, { number: 458, idle_days: 17 }];
  assert.equal(pickNext(picks, new Map([[7, waiting], [458, result]])).number, 458);
});

test('separates a later author reply, a newer head and an edit to an old comment', () => {
  const reply = comment(3, 1, 'I updated the tests');
  const responded = latestDiscussion(base, pull, [reply, note]);
  assert.equal(responded.reply.url, base + '#issuecomment-3');
  const res = withDiscussion(original, responded, null);
  assert.equal(res.nextStep, '核对作者回复');
  assert.match(res.discussion.progress, /提交时间待核实/);
  const updated = withDiscussion(original, responded, head('2026-12-04T00:00:00Z'));
  assert.match(updated.action, /复审/);
  assert.doesNotMatch(updated.action, /已解决/);
  assert.equal(latestDiscussion(base, pull, [reply, { ...note, updated_at: '2026-12-05T00:00:00Z' }]).reply, undefined);
});

test('ignores bots, the author, commands, quotes, fenced code, reactions and hidden markup', () => {
  const ignored = [comment(1, 1, 'please fix this'), { ...note, user: { ...user(2), type: 'Bot' } },
    { ...note, user: { ...user(3), login: 'test[bot]' } }, comment(3, 2, '/ok-to-test'),
    comment(4, 2, '> please fix this\n```js\nplease fix this\n```'),
    comment(5, 2, '<!-- please fix -->'), comment(6, 2, 'Thx!')];
  assert.equal(latestDiscussion(base, pull, ignored), null);
  const question = latestDiscussion(base, pull, [comment(7, 2, 'What happens with long strings?')]);
  assert.equal(question.suggestion, false);
  assert.equal(withDiscussion(original, question, null).nextStep, undefined);
});

test('preserves formal decisions, drafts and missing-review warnings even with a newer comment', () => {
  const discussion = latestDiscussion(base, pull, [note]);
  for (const prior of [null, ...['APPROVED', 'CHANGES_REQUESTED', 'COMMENTED'].map(state =>
    [{ id: 7, state, user: user(3), commit_id: pull.head.sha }])]) {
    const review = evaluateReviewState(base, pull, prior);
    const result = withDiscussion(review, discussion, head('2026-12-06T00:00:00Z'));
    assert.equal(result.status, review.status);
    assert.equal(result.action, review.action);
    assert.equal(result.nextStep, undefined);
    assert.equal(result.evidence[0].url, review.evidence[0].url);
  }
  const draft = evaluateReviewState(base, { ...pull, draft: true }, []);
  assert.equal(withDiscussion(draft, discussion, null).action, draft.action);
});

test('reads paginated comments and verifies the exact head before recommending a re-review', async () => {
  const run = async (sha, partial = false) => {
    const request = async url => {
      if (url.includes('/reviews?')) return Response.json([]);
      if (url.endsWith('/pulls/458')) return Response.json({ ...pull, comments: 2 });
      if (url.includes('/issues/458/comments?')) {
        if (url.includes('page=2')) return partial ? new Response(null, { status: 503 }) : Response.json([note]);
        return Response.json([comment(1, 1, 'details')], { headers: { Link: '<more>; rel="next"' } });
      }
      assert.ok(url.endsWith('/commits/' + pull.head.sha));
      return Response.json({ sha, commit: { committer: { date: '2026-12-05T00:00:00Z' } } });
    };
    return (await collectPriorityReviews('owner/project', [pull], '', request)).get(458);
  };
  assert.match((await run(pull.head.sha)).action, /复审/);
  assert.match((await run('wrong')).discussion.progress, /提交时间待核实/);
  const incomplete = await run('', true);
  assert.equal(incomplete.discussionUnavailable, true);
  assert.equal(incomplete.status, original.status);
  assert.equal(incomplete.discussion, undefined);
});
