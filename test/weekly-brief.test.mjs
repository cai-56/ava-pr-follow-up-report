import assert from 'node:assert/strict';
import test from 'node:test';
import { buildWeeklyBrief } from '../src/weekly-brief.mjs';
import { renderReport } from '../src/report.mjs';

const repo = 'owner/project';
const merged = [
  ['feat(chart): add a scale', ['bug']],
  ['FIX(tooltip)!: align labels', []],
  ['docs: migration', []],
  ['[fix] work around a race', null],
  ['Add map component', ['enhancement']],
  ['Refactor layout', ['bug', 'documentation']],
  ['Clarify example', ['documentation']],
  ['chore: release version', []],
  ['修复（图表）：显示问题', []],
].map(([title, labels], i) => ({ number: i + 1, title, labels, merged_at: '2026-12-08T11:12:13Z' }));

test('counts each merge once, using a type prefix before a single unambiguous label', () => {
  const b = buildWeeklyBrief(repo, [], merged, 0);
  assert.deepEqual(b.groups.map(g => g.items.map(p => p.number)), [[1, 5], [2, 4, 9], [3, 7], [6, 8]]);
  assert.equal(b.groups[0].items[1].basis, '标签');
  assert.match(b.text, /合入 9 条 PR/);
  assert.match(b.mergeRule, /不代表已发布/);
  assert.ok(b.groups.flatMap(g => g.items).every(p => p.url === 'https://github.com/owner/project/pull/' + p.number));
});

test('shows up to three issues in open, discussion and recency order without mutating input', () => {
  const issues = [100, 0, 4, 4, 1].map((comments, i) => ({
    number: i + 1, state: i ? 'open' : 'closed', comments, createdAt: '2026-12-0' + (i + 1) + 'T00:00:00Z',
    title: 'Issue ' + i, html_url: 'https://example.com/',
  }));
  const b = buildWeeklyBrief(repo, issues, [], 0);
  assert.deepEqual(b.issues.map(i => i.number), [4, 3, 5]);
  assert.equal(b.issues[0].url, 'https://github.com/owner/project/issues/4');
  assert.equal(issues[0].number, 1);
  assert.match(b.text, /新增 5 条 Issue，没有新开或合入 PR/);
  assert.match(buildWeeklyBrief(repo, [], [], 0).text, /没有新增 Issue/);
});

test('an issue-only week is visible in the summary with no curated material or PRs', () => {
  const issue = { number: 418, state: 'open', title: '<b>Restart</b> [link](unsafe)' };
  const { data, markdown, summary } = renderReport({
    repository: repo, period: { start: new Date('2026-12-06T16:00Z'), end: new Date('2026-12-13T16:00Z') },
    snapshotAt: new Date('2026-12-15T11:00Z'), followUps: [], mergedRecords: [],
    activity: { new_issues: 1, new_prs: 0, pr_records: '[]', issue_records: JSON.stringify([issue]) },
    activityAudit: { repository: repo, issues: { events: [issue] }, pullRequests: { events: [] } },
  });
  assert.equal(data.weeklyBrief.issues[0].number, 418);
  assert.ok(summary.includes('https://github.com/owner/project/issues/418'));
  assert.ok(markdown.includes('&lt;b&gt;Restart&lt;/b&gt;'));
  assert.doesNotMatch(markdown, /<b>|\[link\]\(unsafe\)|本周值得看|合入分类明细/);
});
