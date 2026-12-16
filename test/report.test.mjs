import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { AVA } from '@antv/ava';
import { parseRepository, renderReport, reportPeriod, withFollowUpParameters, withWeekParameters } from '../src/report.mjs';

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
    mergedRecords: [],
  };
  const { markdown: empty, data: { activityLinks, currentWeek } } = renderReport({ ...input, followUps: [] });
  assert.deepEqual(currentWeek, { reachedThreshold: 0, newcomerOpened: 0 });
  const issueSearch = new URL(activityLinks.issues);
  const prSearch = new URL(activityLinks.prs);
  assert.equal(issueSearch.origin + issueSearch.pathname, 'https://github.com/inclusionAI/Avernet/issues');
  assert.equal(prSearch.origin + prSearch.pathname, 'https://github.com/inclusionAI/Avernet/pulls');
  assert.equal(issueSearch.searchParams.get('q'), 'is:issue created:2026-11-22T16:00:00Z..2026-11-29T15:59:59Z');
  assert.equal(prSearch.searchParams.get('q'), 'is:pr created:2026-11-22T16:00:00Z..2026-11-29T15:59:59Z');
  assert.ok(empty.includes(activityLinks.issues));
  assert.ok(empty.includes(activityLinks.prs));
  assert.match(empty, /本周没有新开的 Issue 或 PR/);
  assert.match(empty, /本周没有合入 PR/);
  const mergeSearch = new URL(activityLinks.merged);
  assert.equal(mergeSearch.searchParams.get('q'), 'is:pr is:merged merged:2026-11-22T16:00:00Z..2026-11-29T15:59:59Z');
  assert.match(renderReport({ ...input, followUps: [], mergedRecords: [
    { number: 41, title: 'Fix regression', merged_at: '2026-11-28T03:30:00Z' },
  ] }).markdown, /本周合入 \*\*1\*\* 个 PR[\s\S]*\[#41\].*11:30:00/);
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

test('puts up to five actionable picks first and retains the complete list', () => {
  const snapshotAt = new Date('2026-12-07T08:00:00Z');
  const common = { title: 'Test', is_draft: false, idle_days: 20, stale_non_draft: true };
  const followUps = [
    { ...common, number: 1 }, { ...common, number: 2 },
    { ...common, number: 3, first_time_contributor: true },
    { ...common, number: 4, reached_threshold_this_week: true }, { ...common, number: 5 }, { ...common, number: 6 },
    { ...common, number: 7, first_time_contributor: true, first_contributor_source: 'label', newcomer_opened_this_week: true, is_draft: true, stale_non_draft: false, idle_days: 1 },
  ];
  const { markdown, summary, data } = renderReport({
    repository: 'owner/project', snapshotAt, period: reportPeriod(snapshotAt),
    activity: { new_issues: 0, new_prs: 1 }, followUps, firstContributorLabel: 'first-time-contributor',
  });
  const priority = summary.split('## 优先跟进')[1].split('## 本周动态')[0];
  assert.deepEqual([...priority.matchAll(/\[#(\d+)\]/g)].map(match => Number(match[1])), [7, 4, 3, 1, 2]);
  assert.match(priority, /首次贡献者、长期未更新.*明确的下一步/);
  assert.match(priority, /本期新开的首次贡献者（仓库标签 first-time-contributor）/);
  assert.match(priority, /本期满 14 天未更新.*原帖约定下一步/);
  assert.match(priority, /草稿转为可评审状态/);
  assert.match(priority, /确认下一步和跟进人/);
  assert.match(summary, /去重后 \*\*7\*\* 个/);
  assert.equal([...markdown.matchAll(/^\| \[#\d+\]/gm)].length, 7);
  assert.doesNotMatch(summary, /\| PR \|/);
  assert.equal(data.repository, 'owner/project');
  assert.equal(data.snapshotAt, '2026-12-07 16:00:00');
  assert.deepEqual(data.counts, { issues: 0, prs: 1, overdue: 6, newcomers: 2 });
  assert.deepEqual(data.priority, [7, 4, 3, 1, 2]);
  assert.deepEqual(data.currentWeek, { reachedThreshold: 1, newcomerOpened: 1 });
  assert.equal(data.rows[3].reachedThresholdThisWeek, true);
  assert.equal(data.rows[6].newcomerOpenedThisWeek, true);
  assert.equal(data.rows.length, 7);
  assert.equal(data.rows[6].url, 'https://github.com/owner/project/pull/7');
  assert.equal(data.rows[6].newcomerSource, 'label');
  assert.match(data.rows[6].action, /草稿转为可评审状态/);
});

test('executes both report SQL files in AVA at the time and state boundaries', async () => {
  const ava = new AVA({ llm: { model: 'unused' }, engine: { type: 'duckdb' } });
  try {
    await ava.source({ type: 'json', options: { data: [{ fixture: true }] } });
    const fixture = `WITH pr_fixture(number, state, is_draft, author_association, author_is_bot, updated_at, labels) AS (
      VALUES (1, 'open', false, 'NONE', false, TIMESTAMP '2026-11-20 08:00:00', []),
             (2, 'open', false, 'NONE', false, TIMESTAMP '2026-11-20 08:00:01', []),
             (3, 'open', true, 'NONE', false, TIMESTAMP '2026-11-20 08:00:00', []),
             (4, 'open', false, 'FIRST_TIME_CONTRIBUTOR', false, TIMESTAMP '2026-11-20 08:00:00', []),
             (5, 'closed', false, 'FIRST_TIME_CONTRIBUTOR', false, TIMESTAMP '2026-11-20 08:00:00', []),
             (6, 'open', true, 'FIRST_TIMER', false, TIMESTAMP '2026-11-21 08:00:00', NULL),
             (7, 'open', true, 'FIRST_TIMER', true, TIMESTAMP '2026-11-21 08:00:00', []),
             (8, 'open', NULL, 'NONE', NULL, TIMESTAMP '2026-11-20 08:00:00', []),
             (9, 'open', false, 'NONE', false, TIMESTAMP '2026-12-03 08:00:00', ['FIRST-TIME-CONTRIBUTOR']),
             (10, 'open', false, 'NONE', true, TIMESTAMP '2026-12-03 08:00:00', ['first-time-contributor']),
             (11, 'open', false, 'NONE', false, TIMESTAMP '2026-12-03 08:00:00', ['maybe-first-time-contributor']),
             (12, 'closed', false, 'NONE', false, TIMESTAMP '2026-12-03 08:00:00', ['first-time-contributor']),
             (13, 'open', false, 'NONE', false, TIMESTAMP '2026-11-08 16:00:00', []),
             (14, 'open', false, 'NONE', false, TIMESTAMP '2026-11-15 16:00:00', []),
             (15, 'open', false, 'NONE', false, TIMESTAMP '2026-11-15 15:59:59', []),
             (16, 'open', false, 'FIRST_TIMER', false, TIMESTAMP '2026-11-25', []),
             (17, 'open', false, 'FIRST_TIMER', false, TIMESTAMP '2026-11-30', []),
             (18, 'open', false, 'NONE', false, TIMESTAMP '2026-11-08 15:59:59', [])
    ), pull_requests AS (
      SELECT *, NULL AS title, NULL AS html_url, NULL AS author,
        CASE number
          WHEN 16 THEN TIMESTAMP '2026-11-22 16:00:00'
          WHEN 17 THEN TIMESTAMP '2026-11-29 16:00:00'
          ELSE TIMESTAMP '2026-11-02'
        END AS created_at
      FROM pr_fixture
    ), `;
    const followUp = readFileSync(new URL('../follow-up.sql', import.meta.url), 'utf8')
      .replace('WITH report_time', `${fixture}report_time`);
    const snapshotAt = new Date('2026-12-04T08:00:00Z');
    const period = reportPeriod(snapshotAt);
    const result = await ava.query(withFollowUpParameters(followUp, period, snapshotAt));
    const originals = result.data.filter(row => row.number <= 12);
    assert.deepEqual(originals.map(row => [row.number, row.stale_non_draft, row.first_time_contributor, row.idle_days]), [
      [1, true, false, 14], [4, true, true, 14], [6, false, true, 13],
    ]);
    assert.deepEqual(result.data.filter(row => row.number >= 13).sort((a, b) => a.number - b.number)
      .map(row => [row.number, row.reached_threshold_this_week, row.newcomer_opened_this_week]), [
      [13, true, false], [14, false, false], [15, true, false],
      [16, false, true], [17, false, false], [18, false, false],
    ]);
    const withLabel = await ava.query(withFollowUpParameters(followUp, period, snapshotAt, 'first-time-contributor'));
    assert.deepEqual(withLabel.data.filter(row => row.number <= 12).map(row => [row.number, row.first_contributor_source]), [
      [1, null], [4, 'association'], [6, 'association'], [9, 'label'],
    ]);
    const quotedLabel = "reviewer's first PR $& {{WEEK_START_UTC}}";
    const escaped = withFollowUpParameters("SELECT '{{FIRST_CONTRIBUTOR_LABEL}}' AS label", period, snapshotAt, quotedLabel);
    assert.deepEqual((await ava.query(escaped)).data, [{ label: quotedLabel }]);

    const weekFixture = `WITH raw_issues(number, created_at) AS (
      VALUES (1, TIMESTAMP '2026-11-22 15:59:59'), (2, TIMESTAMP '2026-11-22 16:00:00'),
        (3, TIMESTAMP '2026-11-29 16:00:00')
    ), issues AS (
      SELECT *, 'Weekly issue' AS title, 'open' AS state, 2 AS comments FROM raw_issues
    ), raw_prs(number, title, created_at, merged_at) AS (VALUES
      (4, 'New PR', TIMESTAMP '2026-11-29 15:59:59', NULL),
      (5, 'Merged at start', TIMESTAMP '2026-11-20', TIMESTAMP '2026-11-22 16:00:00'),
      (6, 'Merged at end', TIMESTAMP '2026-11-20', TIMESTAMP '2026-11-29 16:00:00')
    ), pull_requests AS (
      SELECT *, ['bug'] AS labels, CASE WHEN merged_at IS NULL THEN 'open' ELSE 'closed' END AS state,
        merged_at AS closed_at FROM raw_prs
    ), `;
    const activity = readFileSync(new URL('../weekly-activity.sql', import.meta.url), 'utf8')
      .replace('WITH week', `${weekFixture}week`);
    assert.deepEqual((await ava.query(withWeekParameters(activity, period))).data, [
      {
        new_issues: 1, new_prs: 1, merged_prs: 1,
        issue_records: '[{"number":2,"title":"Weekly issue","state":"open","comments":2,"createdAt":"2026-11-22T16:00:00Z"}]',
        pr_records: '[{"number":4,"title":"New PR","createdAt":"2026-11-29T15:59:59Z","state":"open","closedAt":null,"mergedAt":null}]',
        merged_records: '[{"number":5,"title":"Merged at start","labels":["bug"],"merged_at":"2026-11-22T16:00:00Z"}]',
      },
    ]);
  } finally {
    await ava.dispose();
  }
});
