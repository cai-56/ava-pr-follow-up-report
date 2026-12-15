import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { publishArchive } from '../src/publish-archive.mjs';
import { readWeeklyHighlights } from '../src/weekly-highlights.mjs';

const folder = new URL('../archive/2026-12-14/', import.meta.url);
const read = file => readFile(new URL(file, folder));
const json = async file => JSON.parse(await read(file));
const edition = await json('reports.json');
const baseline = await json('github-baseline.json');

test('the December 14 snapshot and ZIP are byte-identical to the checked archive', async () => {
  assert.equal(edition.runUrl, 'https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/49331742923');
  const manifest = (await read('SHA256SUMS.txt')).toString().trim().split(/\r?\n/);
  assert.equal(manifest.length, 7);
  for (const line of manifest) {
    const [digest, file] = line.split('  ');
    assert.equal(createHash('sha256').update(await read(file)).digest('hex'), digest, file);
  }
  assert.ok(manifest.includes('5f430ff1b93692654431e5272362c4a1494f0c71d06d9797bdecfac00d5f63dc  AVA-1131-weekly-2026-12-14.zip'));
});

test('each scheduled report agrees with all three independent event queries', async () => {
  assert.deepEqual(edition.reports.map(r => r.id), ['avernet', 'raft-engine']);
  assert.equal(baseline.results.length, 6);
  for (const report of edition.reports) {
    const audit = await json('reports/' + report.id + '-activity-audit.json');
    const md = (await read('reports/' + report.id + '.md')).toString();
    assert.equal(report.periodEnd, '2026-12-14 00:00:00');
    assert.equal(audit.repository, report.repository);
    assert.equal(Date.parse(audit.periodStart), Date.parse(baseline.periodStart));
    assert.equal(Date.parse(audit.periodEndExclusive), Date.parse(baseline.periodEndExclusive));
    for (const [key, metric] of [['issues', 'issues'], ['pullRequests', 'prs'], ['mergedPullRequests', 'merged']]) {
      const expected = baseline.results.find(item => item.repo === report.repository && item.type === key);
      assert.equal(report.activityLinks[metric], expected.link);
      assert.ok(md.includes(expected.link));
      const count = metric === 'merged' ? report.weeklyMerged.count : report.counts[metric];
      assert.equal(count, expected.total);
      const ids = expected.events.map(([id]) => id);
      assert.equal(new Set(ids).size, count);
      assert.deepEqual(audit[key].ava, ids);
      assert.deepEqual(audit[key].github, ids);
      const time = metric === 'merged' ? 'mergedAt' : 'createdAt';
      assert.deepEqual(audit[key].events.map(e => [e.number, Date.parse(e[time])]),
        expected.events.map(([id, date]) => [id, Date.parse(date)]));
    }
  }
});

test('the dated reading page links the six sources, preserves raw downloads and survives a new week', async t => {
  const pages = await mkdtemp(join(tmpdir(), 'weekly-archive-'));
  t.after(() => rm(pages, { recursive: true, force: true }));
  const editions = await readWeeklyHighlights();
  const selected = editions.find(item => item.weekEnd === '2026-12-14');
  await publishArchive(pages, [{ ...selected, weekEnd: '2026-12-21', entries: [] }, ...editions]);
  const built = file => readFile(join(pages, 'archive', '2026-12-14', file));
  const html = (await built('index.html')).toString();
  assert.ok(html.includes(edition.runUrl));
  assert.equal((html.match(/class="highlight-card"/g) || []).length, 3);
  for (const entry of selected.entries) {
    assert.ok(html.includes('https://github.com/inclusionAI/Avernet/pull/' + entry.number));
    assert.ok(html.includes(entry.heading));
    for (const source of entry.sources) assert.ok(html.includes(source.url));
  }
  for (const line of (await read('SHA256SUMS.txt')).toString().trim().split(/\r?\n/)) {
    const file = line.split('  ')[1];
    assert.ok(html.includes('href="' + file + '"'));
    assert.deepEqual(await built(file), await read(file));
  }
});
