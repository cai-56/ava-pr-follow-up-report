import assert from 'node:assert/strict';
import { test } from 'node:test';
import { verifyWeeklyActivity } from '../src/activity-audit.mjs';

const repository = 'owner/project';
const period = {
  start: new Date('2026-11-29T16:00:00Z'),
  end: new Date('2026-12-06T16:00:00Z'),
};

function activity(issues, prs, merged = []) {
  const created = row => typeof row === 'number'
    ? { number: row, createdAt: period.start.toISOString() }
    : { number: row.number, createdAt: new Date(row.time).toISOString() };
  const pull = row => ({ ...created(row), state: 'open', closedAt: null, mergedAt: null });
  return {
    new_issues: issues.length, issue_records: JSON.stringify(issues.map(created)),
    new_prs: prs.length, pr_records: JSON.stringify(prs.map(pull)), merged_prs: merged.length,
  };
}

function searchFixture(issues, prs, merged = []) {
  return async url => {
    const q = url.searchParams.get('q');
    const kind = q.includes('is:pr') ? 'pr' : 'issue';
    const isMerge = q.includes('is:merged');
    const [first, last] = q.split(isMerge ? 'merged:' : 'created:')[1].split('..').map(Date.parse);
    const rows = (isMerge ? merged : kind === 'pr' ? prs : issues)
      .filter(row => row.time >= first && row.time <= last);
    const page = Number(url.searchParams.get('page'));
    const perPage = Number(url.searchParams.get('per_page'));
    const items = rows.slice((page - 1) * perPage, page * perPage).map(row => ({
      number: row.number, state: 'open', closed_at: null,
      repository_url: `https://api.github.com/repos/${repository}`,
      created_at: new Date(isMerge ? +period.start - 1000 : row.time).toISOString(),
      ...(kind === 'pr' ? { pull_request: { merged_at: isMerge ? new Date(row.time).toISOString() : null } } : {}),
    }));
    return Response.json({ total_count: rows.length, incomplete_results: false, items });
  };
}

test('verifies exact numbers across search pages and respects the half-open period', async () => {
  const prs = Array.from({ length: 101 }, (_, index) => ({ number: index + 2, time: +period.start }));
  const fetchImpl = searchFixture([{ number: 1, time: +period.start }, { number: 103, time: +period.end }], prs);
  const result = await verifyWeeklyActivity({
    repository, period, mergedRecords: [], activity: activity([1], prs.map(row => row.number).reverse()), fetchImpl,
  });
  assert.deepEqual(result.issues, { ava: [1], github: [1], events: [{ number: 1, createdAt: period.start.toISOString() }] });
  assert.deepEqual(result.pullRequests.ava, prs.map(row => row.number));
  assert.deepEqual(result.pullRequests.github, result.pullRequests.ava);
  assert.equal(result.pullRequests.events.filter(row => row.outcome === 'open').length, 101);
});

test('splits searches that would exceed GitHub’s result limit', async () => {
  const middle = (+period.start + +period.end) / 2;
  const prs = Array.from({ length: 1001 }, (_, index) => ({
    number: index + 1,
    time: index < 500 ? middle - 1000 : middle,
  }));
  const numbers = prs.map(row => row.number);
  const result = await verifyWeeklyActivity({
    repository, period, mergedRecords: [], activity: activity([], prs), fetchImpl: searchFixture([], prs),
  });
  assert.deepEqual(result.issues, { ava: [], github: [], events: [] });
  assert.deepEqual(result.pullRequests.ava, numbers);
  assert.deepEqual(result.pullRequests.github, numbers);
});

test('rejects equal counts with different numbers', async () => {
  const fetchImpl = searchFixture([{ number: 2, time: +period.start }], []);
  await assert.rejects(verifyWeeklyActivity({ repository, period, mergedRecords: [], activity: activity([1], []), fetchImpl }),
    /AVA-only 1 \[1\], GitHub-only 1 \[2\]/);
});

test('rejects incomplete GitHub searches even in a zero-count week', async () => {
  const fetchImpl = async () => Response.json({ total_count: 0, incomplete_results: true, items: [] });
  await assert.rejects(verifyWeeklyActivity({ repository, period, mergedRecords: [], activity: activity([], []), fetchImpl }),
    /did not return a complete result/);
});

test('retries a transient search connection failure before publishing', async () => {
  const tried = new Set();
  const search = searchFixture([], []);
  const fetchImpl = async url => {
    const query = url.searchParams.get('q');
    if (!tried.has(query)) {
      tried.add(query);
      throw new TypeError('fetch failed');
    }
    return search(url);
  };
  const result = await verifyWeeklyActivity({ repository, period, mergedRecords: [], activity: activity([], []), fetchImpl });
  assert.equal(tried.size, 3);
  assert.deepEqual(result.issues, { ava: [], github: [], events: [] });
  assert.deepEqual(result.pullRequests, { ava: [], github: [], events: [] });
});

test('verifies merge times for a PR created before the reporting period', async () => {
  const mergedRecords = [{ number: 24, merged_at: '2026-12-02T10:00:00Z' }];
  const fetchImpl = searchFixture([], [], [{ number: 24, time: Date.parse(mergedRecords[0].merged_at) }]);
  const result = await verifyWeeklyActivity({
    repository, period, mergedRecords, activity: activity([], [], mergedRecords), fetchImpl,
  });
  assert.deepEqual(result.mergedPullRequests, {
    ava: [24], github: [24], events: [{ number: 24, mergedAt: '2026-12-02T10:00:00.000Z' }],
  });
});

test('rejects an incorrect merge time even when the PR number matches', async () => {
  const mergedRecords = [{ number: 24, merged_at: '2026-12-02T10:00:00Z' }];
  const fetchImpl = searchFixture([], [], [{ number: 24, time: Date.parse('2026-12-02T10:00:01Z') }]);
  await assert.rejects(verifyWeeklyActivity({
    repository, period, mergedRecords, activity: activity([], [], mergedRecords), fetchImpl,
  }), /Weekly merge time mismatch.*#24/);
});
