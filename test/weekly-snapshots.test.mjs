import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import AdmZip from 'adm-zip';
import { publishArchive, publishHome } from '../src/publish-archive.mjs';
import { captureWeek, stageWeeks } from '../src/weekly-snapshots.mjs';
import { beijingTime, githubActivityLinks, reportPeriod } from '../src/report.mjs';

const original = new URL('../archive/2026-12-14/', import.meta.url);
const read = path => readFile(path, 'utf8');
const json = async path => JSON.parse(await read(path));

async function setup(t) {
  const root = await mkdtemp(join(tmpdir(), 'weekly-archive-test-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const pages = join(root, 'pages');
  const pending = join(root, 'pending');
  await mkdir(join(pages, 'reports'), { recursive: true });
  return { root, pages, pending };
}

async function emptyWeek(pages, week, run) {
  const period = reportPeriod(new Date(week + 'T01:00:00+08:00'), week);
  const { reports } = await json(new URL('reports.json', original));
  const snapshot = {
    runUrl: 'https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/' + run,
    reports: [],
  };
  for (const { id, name, repository } of reports) {
    const entry = { id, name, repository, activityAudited: true, focus: null,
      counts: { issues: 0, prs: 0 }, weeklyMerged: { count: 0 },
      outcomes: { mergeText: '本周没有合入 PR。' }, periodStart: beijingTime(period.start),
      periodEnd: beijingTime(period.end), snapshotAt: week + ' 11:30:00',
      activityLinks: githubActivityLinks(repository, period) };
    snapshot.reports.push(entry);
    const empty = { ava: [], github: [], events: [] };
    const audit = { repository, periodStart: period.start, periodEndExclusive: period.end,
      issues: empty, pullRequests: empty, mergedPullRequests: empty };
    await writeFile(join(pages, 'reports', id + '.md'),
      [repository, entry.periodStart, entry.periodEnd, ...Object.values(entry.activityLinks)].join('\n'));
    await writeFile(join(pages, 'reports', id + '-activity-audit.json'), JSON.stringify(audit));
  }
  await writeFile(join(pages, 'reports.json'), JSON.stringify(snapshot));
  return snapshot;
}

test('the HTML alone contains both repositories, verified totals, next actions and downloads', async t => {
  const { pages } = await setup(t);
  const data = await json(new URL('reports.json', original));
  data.reports[0].focus.action = 'Check <b> & $&';
  await publishHome(pages, data, ['2026-12-14']);
  const html = await read(join(pages, 'index.html'));
  const summary = html.split('id="static-summary"')[1].split('</section>')[0];
  assert.ok(html.includes('<style>') && !html.includes('rel="stylesheet"'));
  assert.ok(summary.includes('2026-12-07 00:00') && summary.includes('2026-12-14 00:00'));
  for (const report of data.reports) {
    assert.ok(summary.includes(report.name));
    assert.ok(summary.includes('pull/' + report.focus.number));
    assert.ok(summary.includes('reports/' + report.id + '.md'));
    for (const url of Object.values(report.activityLinks)) assert.ok(summary.includes(url));
  }
  assert.ok(summary.includes('Check &lt;b&gt; &amp; $&amp;'));
  assert.ok(summary.includes('新建 PR 247 条') && summary.includes('合入 PR 176 条'));
  assert.ok(summary.includes('archive/2026-12-14/'));
});

test('successive builds keep earlier weeks, sort across years and freeze the first run even on a manual refresh', async t => {
  const { root, pages, pending } = await setup(t);
  const first = await emptyWeek(pages, '2026-12-28', 11);
  const a = await publishArchive(pages, [], { pending, event: 'schedule' });
  assert.deepEqual(a.dates, ['2026-12-28', '2026-12-14']);
  const second = join(root, 'second');
  const refreshed = await emptyWeek(pages, '2026-12-28', 12);
  const b = await publishArchive(pages, [], { history: pending, pending: second, event: 'workflow_dispatch' });
  await publishHome(pages, refreshed, b.dates);
  assert.deepEqual(b.additions, []);
  assert.ok((await read(join(pages, 'index.html'))).includes(refreshed.runUrl));
  const next = join(root, 'fresh-runner');
  await mkdir(join(next, 'reports'), { recursive: true });
  await emptyWeek(next, '2027-01-04', 13);
  const c = await publishArchive(next, [], { history: pending, pending: second, event: 'workflow_dispatch',
    now: new Date('2027-01-04T16:00:00Z') });
  assert.deepEqual(c.dates, ['2027-01-04', '2026-12-28', '2026-12-14']);
  assert.deepEqual(c.additions, ['2027-01-04']);
  const index = await read(join(next, 'archive/index.html'));
  assert.ok(index.indexOf('2027-01-04/') < index.indexOf('2026-12-28/'));
  const previous = join(next, 'archive/2026-12-28');
  const html = await read(join(previous, 'index.html'));
  assert.ok(html.includes('定时发布') && html.includes(first.runUrl) && !html.includes(refreshed.runUrl));
  assert.ok(html.includes('没有可推荐') && !html.includes('id="weekly-highlights"'));
  assert.ok(html.includes('../2027-01-04/') && html.includes('../2026-12-14/'));
  assert.ok((await read(join(next, 'archive/2027-01-04/index.html'))).includes('手动发布'));
  const zip = new AdmZip(join(previous, 'AVA-1131-weekly-2026-12-28.zip'));
  assert.deepEqual(JSON.parse(zip.readAsText('reports.json')), first);
  for (const file of zip.getEntries()) {
    assert.deepEqual(file.getData(), await readFile(join(previous, file.entryName)));
  }
});

test('a Monday refresh validates receipts and leaves the dated edition for a delayed scheduled run', async t => {
  const { pages, pending, root } = await setup(t);
  const week = '2026-12-21';
  const manual = await emptyWeek(pages, week, 21);
  const options = { pending, event: 'workflow_dispatch', now: new Date('2026-12-20T16:00:00Z') };
  const preview = await publishArchive(pages, [], options);
  assert.ok(!preview.additions.includes(week) && !preview.dates.includes(week));
  await assert.rejects(read(join(pending, week, 'reports.json')), /ENOENT/);
  await publishHome(pages, manual, preview.dates, options.event);
  const html = await read(join(pages, 'index.html'));
  assert.match(html, /手动刷新 · 本期待归档/);
  assert.ok(html.includes(manual.runUrl) && html.includes('href="archive/"'));
  assert.doesNotMatch(html, /本期归档|archive\/2026-12-21/);
  assert.ok(html.indexOf('id="focus-panel"') < html.indexOf('class="metrics"'));
  assert.match(html, /没有可推荐/);
  manual.reports[0].counts.issues = 1;
  await writeFile(join(pages, 'reports.json'), JSON.stringify(manual));
  await assert.rejects(stageWeeks(pages, options), /avernet issues/);
  const scheduled = await emptyWeek(pages, week, 22);
  const actual = await publishArchive(pages, [], {
    history: pending, pending: join(root, 'scheduled'), event: 'schedule', now: new Date('2026-12-21T15:59:59Z'),
  });
  assert.deepEqual(actual.additions, [week]);
  await publishHome(pages, scheduled, actual.dates, 'schedule');
  const live = await read(join(pages, 'index.html'));
  assert.ok(live.includes('定时运行') && live.includes('archive/2026-12-21/') && !live.includes('手动刷新'));
  const zip = new AdmZip(join(root, 'scheduled', week, 'AVA-1131-weekly-2026-12-21.zip'));
  assert.deepEqual(JSON.parse(zip.readAsText('reports.json')), scheduled);
  assert.equal(JSON.parse(zip.readAsText('publication.json')).event, 'schedule');
});

test('a refreshed dashboard cannot replace the original scheduled ZIP and run', async t => {
  const { pages, pending } = await setup(t);
  await cp(original, pages, { recursive: true });
  const snapshot = await json(join(pages, 'reports.json'));
  snapshot.runUrl = snapshot.runUrl.replace(/\d+$/, '99');
  await writeFile(join(pages, 'reports.json'), JSON.stringify(snapshot));
  await stageWeeks(pages, { pending, event: 'workflow_dispatch' });
  assert.deepEqual(await readFile(join(pending, '2026-12-14/reports.json')), await readFile(new URL('reports.json', original)));
});

test('missing history, altered raw files, mixed periods and mismatching counts block publication', async t => {
  const { pages, pending, root } = await setup(t);
  await assert.rejects(stageWeeks(pages, { history: join(root, 'missing') }), /ENOENT/);
  const snapshot = await emptyWeek(pages, '2027-01-04', 1);
  await stageWeeks(pages, { pending, event: 'schedule' });
  await writeFile(join(pending, '2027-01-04/reports/avernet.md'), 'changed');
  await assert.rejects(stageWeeks(pages, { history: pending }), /checksum/);
  await assert.rejects(captureWeek(pages, 'push'), /trigger/);
  snapshot.reports[1].periodEnd = '2026-12-28 00:00:00';
  await writeFile(join(pages, 'reports.json'), JSON.stringify(snapshot));
  await assert.rejects(captureWeek(pages, 'schedule'), /raft-engine/);
  snapshot.reports[0].counts.issues = 1;
  await writeFile(join(pages, 'reports.json'), JSON.stringify(snapshot));
  await assert.rejects(captureWeek(pages, 'schedule'), /avernet issues/);
});
