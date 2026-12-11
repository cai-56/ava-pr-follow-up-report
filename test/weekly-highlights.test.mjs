import assert from 'node:assert/strict';
import { test } from 'node:test';
import { renderHighlightsArchive, renderReport, reportPeriod } from '../src/report.mjs';
import { readWeeklyHighlights, selectWeeklyHighlights } from '../src/weekly-highlights.mjs';

const editions = await readWeeklyHighlights();
const context = {
  repository: 'INCLUSIONAI/avernet',
  weekEnd: '2026-12-07',
  mergedEvents: [4864, 4810, 4770].map(number => ({ number })),
};

test('publishes only highlights for the selected repository and verified week', () => {
  const entries = selectWeeklyHighlights(editions, context);
  assert.deepEqual(entries.map(entry => entry.number), [4864, 4810, 4770]);
  assert.deepEqual(selectWeeklyHighlights(editions, { ...context, repository: 'tikv/raft-engine' }), []);
  assert.deepEqual(selectWeeklyHighlights(editions, { ...context, weekEnd: '2026-12-14' }), []);
  assert.throws(() => selectWeeklyHighlights(editions, { ...context, mergedEvents: [] }), /missing from the verified merges/);

  const duplicated = [{ ...editions[0], entries: [entries[0], entries[0]] }];
  assert.throws(() => selectWeeklyHighlights(duplicated, context), /duplicated/);
  const moved = [{ ...editions[0], entries: [{ ...entries[0], sources: [
    { label: 'Unpinned upstream', url: 'https://github.com/inclusionAI/Avernet/blob/main/example.md' },
  ] }] }];
  assert.throws(() => selectWeeklyHighlights(moved, context), /pinned source/);
});

test('puts claims, evidence and canonical PR links into Markdown and the dated archive', () => {
  const snapshotAt = new Date('2026-12-11T07:00:00Z');
  const highlights = selectWeeklyHighlights(editions, context);
  const input = {
    repository: 'inclusionAI/Avernet', snapshotAt, period: reportPeriod(snapshotAt),
    activity: { new_issues: 0, new_prs: 0 }, followUps: [],
  };
  const { markdown, data } = renderReport({ ...input, highlights });
  assert.match(markdown, /本周值得看[\s\S]*谁会受益[\s\S]*验证范围/);
  assert.equal(data.highlights[0].url, 'https://github.com/inclusionAI/Avernet/pull/4864');
  assert.ok(markdown.includes(highlights[0].sources[0].url));
  assert.equal(renderReport(input).data.highlights, undefined);
  const archive = renderHighlightsArchive(editions);
  assert.match(archive, /inclusionAI\/Avernet · 2026-12-07 周报/);
  assert.ok(archive.includes(data.highlights[0].url));
});
