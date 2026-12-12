// This test deliberately uses no app code, dependencies, credentials or network.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const root = new URL('../examples/verified/', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
const { samples } = JSON.parse(read('manifest.json'));
const expected = {
  avernet: [9, 294, 212], ava: [10, 10, 5], raft: [0, 1, 0], empty: [0, 0, 0], pre: null,
};

for (const [name, totals] of Object.entries(expected)) {
  const { files, run } = samples[name];
  test(`${name} · Actions ${run} · ${totals?.join(' / ') ?? 'before creation'}`, () => {
    const checked = file => {
      const text = read(`${name}/${file}`);
      assert.equal(createHash('sha256').update(text).digest('hex'), files[file], file);
      return text;
    };
    const report = checked('report.md');
    const audit = JSON.parse(checked('activity-audit.json'));
    const start = Date.parse(audit.periodStart);
    const end = Date.parse(audit.periodEndExclusive);
    assert.ok(report.includes(audit.repository));
    assert.equal(end - start, 7 * 86400000);
    if (!totals) {
      assert.ok(Date.parse(audit.repositoryCreatedAt) >= end);
      assert.equal(audit.status, 'before-creation');
      assert.equal(audit.pullRequests, undefined);
      assert.match(report, /仓库尚未建立/);
      return;
    }
    assert.ok(Date.parse(audit.repositoryCreatedAt) < end);
    const { issues, pullRequests, mergedPullRequests } = audit;
    const groups = [issues, pullRequests, mergedPullRequests];
    assert.deepEqual(groups.map(group => group.events.length), totals);
    for (const group of groups) {
      const ids = group.events.map(row => row.number);
      assert.equal(ids.length, new Set(ids).size);
      assert.deepEqual(ids, group.ava);
      assert.deepEqual(ids, group.github);
      for (const row of group.events) {
        const time = Date.parse(group === mergedPullRequests ? row.mergedAt : row.createdAt);
        assert.ok(time >= start && time < end);
        if (group !== issues) assert.ok(report.includes(`(https://github.com/${audit.repository}/pull/${row.number})`));
      }
    }
    const merges = new Map(mergedPullRequests.events.map(e => [e.number, Date.parse(e.mergedAt)]));
    const counts = { open: 0, sameWeek: 0, later: 0, closed: 0 };
    for (const e of pullRequests.events) {
      const outcome = merges.has(e.number) ? 'sameWeek' : e.mergedAt ? 'later' : e.closedAt ? 'closed' : 'open';
      assert.equal(e.outcome, outcome);
      if (outcome === 'sameWeek') assert.equal(Date.parse(e.mergedAt), merges.get(e.number));
      if (outcome === 'later') assert.ok(Date.parse(e.mergedAt) >= end);
      if (outcome === 'closed') assert.ok(Date.parse(e.closedAt) >= Date.parse(e.createdAt));
      counts[outcome]++;
    }
    if (totals[1]) {
      assert.ok(report.includes(`仍开放 ${counts.open} 条，当周合入 ${counts.sameWeek} 条，周后合入 ${counts.later} 条，关闭未合入 ${counts.closed} 条`));
    }
    if (totals[2]) assert.ok(report.includes(`${merges.size - counts.sameWeek} 条在本周之前提交`));
    if (name === 'empty') assert.match(report, /本周没有合入 PR[\s\S]*去重后 \*\*15\*\* 个/);
  });
}
