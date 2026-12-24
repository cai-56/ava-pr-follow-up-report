import assert from 'node:assert/strict';
import test from 'node:test';
import { latestDiscussion, withDiscussion } from '../src/discussion.mjs';
import { collectPriorityReviews, evaluateReviewState } from '../src/review-status.mjs';
import { pickNext } from '../src/outcomes.mjs';
import { renderReport, reportPeriod } from '../src/report.mjs';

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

test('preserves version ranges, package scopes and versions while dropping standalone mentions', () => {
  const text = '请补充 @antv/ava@4.0.7 在 Node <18 或 >22 的测试。';
  const message = '@reviewer ' + text.replace('@antv/ava@4.0.7', '`@antv/ava@4.0.7`');
  const discussion = latestDiscussion(base, pull, [comment(2, 2, message)]);
  assert.deepEqual(discussion.excerpts, [text]);
  assert.equal(discussion.suggestion, true);
  const points = '- 检查 ava@4.0.7 与 @antv/ava@4.*。\n- Node >= 18 且 <= 22。\n- 数值 a < b && b > c。';
  assert.deepEqual(latestDiscussion(base, pull, [comment(2, 2, points)]).excerpts, [
    '检查 ava@4.0.7 与 @antv/ava@4.*。', 'Node >= 18 且 <= 22。', '数值 a < b && b > c。',
  ]);
  assert.equal(latestDiscussion(base, pull, [comment(2, 2, '@reviewer @another-user')]), null);
  const linked = latestDiscussion(base, pull, [comment(2, 2, '<https://example.org> **请补充** Node <18 的测试。')]);
  assert.deepEqual(linked.excerpts, ['请补充 Node <18 的测试。']);
  assert.equal(linked.suggestion, true);
});

test('keeps link text, package suffixes and adjacent version bounds in a comment', () => {
  const message = '请补充 [`@antv/ava`](https://www.npmjs.com/package/@antv/ava)@4.0.7 的测试。';
  const linked = latestDiscussion(base, pull, [comment(2, 2, message)]);
  assert.deepEqual(linked.excerpts, ['请补充 @antv/ava@4.0.7 的测试。']);
  assert.equal(linked.suggestion, true);
  const titled = "请补充 [Node](https://nodejs.org '文档')@18 和 @antv/ava@4.0.7。";
  assert.deepEqual(latestDiscussion(base, pull, [comment(2, 2, titled)]).excerpts, [
    '请补充 Node@18 和 @antv/ava@4.0.7。',
  ]);
  const bounds = '见[兼容表](https://example.org/doc(v2))：Node<18或>22不支持。';
  const points = '- ' + bounds + '\n- [Node](https://nodejs.org/ "官网") >=18 且 <23。\n- @antv/ava@4.*需复查。 https://example.org/doc';
  assert.deepEqual(latestDiscussion(base, pull, [comment(2, 2, points)]).excerpts, [
    '见兼容表：Node<18或>22不支持。', 'Node >=18 且 <23。', '@antv/ava@4.*需复查。',
  ]);
});

test('retains a leading GitHub review reference when it is the subject, and skips link-only lines', () => {
  const link = 'https://github.com/tikv/raft-engine/pull/286#discussion_r1118822597';
  const note = latestDiscussion(base, pull, [comment(2, 2, link + ' is still not addressed. Is there any confusion?')]);
  assert.deepEqual(note.excerpts, ['#discussion_r1118822597 is still not addressed. Is there any confusion?']);
  assert.equal(note.suggestion, true);
  assert.equal(note.url, base + '#issuecomment-2');
  assert.equal(latestDiscussion(base, pull, [comment(2, 2, link + '\n<https://example.org/>')]), null);
  assert.equal(latestDiscussion(base, pull, [comment(2, 2, link + ' https://example.org/')]), null);
  assert.equal(latestDiscussion(base, pull, [comment(2, 2, link + ' <https://example.org/>')]), null);
});

test('keeps leading numeric bounds while ignoring quoted requests and fenced examples', () => {
  for (const bound of ['>22', '>= 22', '<18', '<=18']) {
    const text = bound + ' 时需要额外检查。';
    const discussion = latestDiscussion(base, pull, [comment(2, 2,
      '> please fix this\n>quoted text\n~~~js\nplease add tests\n~~~\n' + text)]);
    assert.deepEqual(discussion.excerpts, [text]);
    assert.equal(discussion.suggestion, false);
  }
});

test('stores literal comparison signs in JSON and escapes them once in both Markdown outputs', () => {
  const text = '请核对 Node <18 或 >22 与 <em>beta</em> & @antv/ava@4.0.7。';
  const review = withDiscussion(original, latestDiscussion(base, pull, [comment(2, 2, text)]), null);
  const snapshotAt = new Date('2026-12-21T07:44:00Z');
  const { data, markdown, summary } = renderReport({
    repository: 'owner/project', snapshotAt, period: reportPeriod(snapshotAt),
    activity: { new_issues: 0, new_prs: 0 }, reviews: new Map([[458, review]]),
    followUps: [{ number: 458, title: 'fix: Node <18 或 >22', idle_days: 20, stale_non_draft: true }],
  });
  assert.deepEqual(data.rows[0].review.discussion.excerpts, [text]);
  for (const output of [markdown, summary]) {
    assert.ok(output.includes('fix: Node &lt;18 或 &gt;22'));
    assert.ok(output.includes('Node &lt;18 或 &gt;22 与 &lt;em&gt;beta&lt;/em&gt; &amp; @antv/ava@4.0.7。'));
    assert.ok(output.includes(base + '#issuecomment-2'));
    assert.doesNotMatch(output, /<em>|&amp;lt;/);
  }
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
