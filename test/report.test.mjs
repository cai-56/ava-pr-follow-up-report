import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { AVA } from '@antv/ava';
import { parseRepository, renderReport, reportPeriod } from '../src/report.mjs';

test('ends the last completed week at midnight Monday in Beijing', () => {
  assert.deepEqual(reportPeriod(new Date('2026-11-29T15:59:59Z')), {
    start: new Date('2026-11-15T16:00:00Z'), end: new Date('2026-11-22T16:00:00Z'),
  });
  assert.deepEqual(reportPeriod(new Date('2026-11-29T16:00:00Z')), {
    start: new Date('2026-11-22T16:00:00Z'), end: new Date('2026-11-29T16:00:00Z'),
  });
  const now = new Date('2026-12-04T08:00:00Z');
  assert.equal(reportPeriod(now, '2026-11-23').end.toISOString(), '2026-11-22T16:00:00.000Z');
  assert.throws(() => reportPeriod(now, '2026-12-07'), /Monday/);
  assert.throws(() => reportPeriod(now, '2026-11-31'), /Monday/);
  assert.throws(() => reportPeriod(now, '2026-11-29'), /Monday/);
  assert.equal(parseRepository(' inclusionAI/Avernet '), 'inclusionAI/Avernet');
  assert.throws(() => parseRepository('inclusionAI/Avernet/extra'), /owner\/name/);
});

test('renders a zero-activity week with or without a backlog', () => {
  const snapshotAt = new Date('2026-12-04T08:00:00Z');
  const input = {
    repository: 'inclusionAI/Avernet',
    snapshotAt,
    period: reportPeriod(snapshotAt),
    activity: { new_issues: 0, new_prs: 0 },
  };
  const empty = renderReport({ ...input, followUps: [] }).markdown;
  assert.match(empty, /本周没有新开的 Issue 或 PR/);
  assert.match(empty, /当前没有符合条件的待跟进 PR/);
  const pr = {
    number: 892, title: 'a | b\n<img>', html_url: 'https://example.com', author: 'chenxushao',
    author_association: 'NONE', is_draft: false, created_at: '2026-08-07 09:55:52',
    updated_at: '2026-08-10 02:22:42', idle_days: 116, stale_non_draft: true,
  };
  const withBacklog = renderReport({ ...input, followUps: [pr] }).markdown;
  assert.match(withBacklog, /本周没有新开的 Issue 或 PR/);
  assert.match(withBacklog, /\[#892\]\(https:\/\/github\.com\/inclusionAI\/Avernet\/pull\/892\)/);
  assert.ok(withBacklog.includes('a \\| b &lt;img&gt;'));
  assert.doesNotMatch(withBacklog, /example\.com|当前没有符合条件/);
});

test('executes both report SQL files in AVA at the time and state boundaries', async () => {
  const ava = new AVA({ llm: { model: 'unused' }, engine: { type: 'duckdb' } });
  try {
    await ava.source({ type: 'json', options: { data: [{ fixture: true }] } });
    const fixture = `WITH pr_fixture(number, state, is_draft, author_association, author_is_bot, updated_at) AS (
      VALUES (1, 'open', false, 'NONE', false, TIMESTAMP '2026-11-20 08:00:00'),
             (2, 'open', false, 'NONE', false, TIMESTAMP '2026-11-20 08:00:01'),
             (3, 'open', true, 'NONE', false, TIMESTAMP '2026-11-20 08:00:00'),
             (4, 'open', false, 'FIRST_TIME_CONTRIBUTOR', false, TIMESTAMP '2026-11-20 08:00:00'),
             (5, 'closed', false, 'FIRST_TIME_CONTRIBUTOR', false, TIMESTAMP '2026-11-20 08:00:00'),
             (6, 'open', true, 'FIRST_TIMER', false, TIMESTAMP '2026-11-21 08:00:00'),
             (7, 'open', true, 'FIRST_TIMER', true, TIMESTAMP '2026-11-21 08:00:00'),
             (8, 'open', NULL, 'NONE', NULL, TIMESTAMP '2026-11-20 08:00:00')
    ), pull_requests AS (
      SELECT *, NULL AS title, NULL AS html_url, NULL AS author, TIMESTAMP '2026-11-02' AS created_at FROM pr_fixture
    ), `;
    const followUp = readFileSync(new URL('../follow-up.sql', import.meta.url), 'utf8')
      .replace('WITH report_time', `${fixture}report_time`)
      .replace('{{SNAPSHOT_UTC}}', '2026-12-04 08:00:00');
    const result = await ava.query(followUp);
    assert.deepEqual(result.data.map(row => [row.number, row.stale_non_draft, row.first_time_contributor, row.idle_days]), [
      [1, true, false, 14], [4, true, true, 14], [6, false, true, 13],
    ]);

    const weekFixture = `WITH issues(created_at) AS (
      VALUES (TIMESTAMP '2026-11-22 15:59:59'), (TIMESTAMP '2026-11-22 16:00:00'), (TIMESTAMP '2026-11-29 16:00:00')
    ), pull_requests(created_at) AS (VALUES (TIMESTAMP '2026-11-29 15:59:59')), `;
    const activity = readFileSync(new URL('../weekly-activity.sql', import.meta.url), 'utf8')
      .replace('WITH week', `${weekFixture}week`)
      .replace('{{WEEK_START_UTC}}', '2026-11-22 16:00:00')
      .replace('{{WEEK_END_UTC}}', '2026-11-29 16:00:00');
    assert.deepEqual((await ava.query(activity)).data, [{ new_issues: 1, new_prs: 1 }]);
  } finally {
    await ava.dispose();
  }
});
