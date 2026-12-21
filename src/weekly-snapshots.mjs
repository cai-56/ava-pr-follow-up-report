import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import AdmZip from 'adm-zip';
import { beijingTime, githubActivityLinks, reportPeriod } from './report.mjs';

export const targets = [
  { id: 'avernet', name: 'Avernet', repository: 'inclusionAI/Avernet', firstContributorLabel: '' },
  { id: 'raft-engine', name: 'Raft Engine', repository: 'tikv/raft-engine', firstContributorLabel: 'first-time-contributor' },
];

const bundled = fileURLToPath(new URL('../archive/', import.meta.url));
const rawFiles = ['reports.json', ...targets.flatMap(({ id }) => [
  `reports/${id}.md`, `reports/${id}-activity-audit.json`,
])];
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const runPattern = /^https:\/\/github\.com\/cai-56\/ava-pr-follow-up-report\/actions\/runs\/[1-9]\d*$/;
const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const validEvents = new Set(['schedule', 'workflow_dispatch']);

function check(ok, message) {
  if (!ok) throw new Error('Invalid weekly archive: ' + message);
}

async function readFiles(dir, names) {
  return new Map(await Promise.all(names.map(async name => [name, await readFile(join(dir, name))])));
}

async function writeFiles(dir, files) {
  await mkdir(join(dir, 'reports'), { recursive: true });
  await Promise.all([...files].map(([name, contents]) => writeFile(join(dir, name), contents)));
}

// Reject mixed weeks, missing repositories and partial or inconsistent receipts before publishing.
function verify(files, week) {
  const { runUrl, reports } = JSON.parse(files.get('reports.json'));
  check(runPattern.test(runUrl) && reports.length === targets.length, 'run or repository count');
  const period = reportPeriod(new Date(week + 'T00:00:00+08:00'), week);
  const audits = [];
  for (const [i, { id, repository }] of targets.entries()) {
    const r = reports[i];
    const audit = JSON.parse(files.get(`reports/${id}-activity-audit.json`));
    const md = files.get(`reports/${id}.md`).toString();
    const links = githubActivityLinks(repository, period);
    check(r.id === id && r.repository === repository && r.activityAudited && audit.repository === repository
      && r.periodStart === beijingTime(period.start) && r.periodEnd === beijingTime(period.end)
      && Date.parse(audit.periodStart) === +period.start && Date.parse(audit.periodEndExclusive) === +period.end
      && md.includes(repository) && md.includes(r.periodStart) && md.includes(r.periodEnd), week + ' ' + id);
    for (const [kind, metric] of [['issues', 'issues'], ['pullRequests', 'prs'], ['mergedPullRequests', 'merged']]) {
      const { ava, github, events } = audit[kind];
      const count = metric === 'merged' ? r.weeklyMerged.count : r.counts[metric];
      check(links[metric] === r.activityLinks[metric] && md.includes(links[metric])
        && events.length === count && ava.length === count && github.length === count
        && events.every((e, index) => {
          const at = Date.parse(metric === 'merged' ? e.mergedAt : e.createdAt);
          return Number.isSafeInteger(e.number) && e.number > (ava[index - 1] ?? 0)
            && e.number === ava[index] && e.number === github[index] && at >= +period.start && at < +period.end;
        }), week + ' ' + id + ' ' + kind);
    }
    audits.push(audit);
  }
  return { week, runUrl, reports, audits };
}

export async function captureWeek(pages, event) {
  check(validEvents.has(event), 'trigger');
  const files = await readFiles(pages, rawFiles);
  const week = JSON.parse(files.get('reports.json')).reports[0].periodEnd.slice(0, 10);
  check(datePattern.test(week), 'date');
  const snapshot = verify(files, week);
  files.set('publication.json', Buffer.from(JSON.stringify({ event }) + '\n'));
  const zip = new AdmZip();
  for (const [name, bytes] of files) zip.addFile(name, bytes);
  files.set(`AVA-1131-weekly-${week}.zip`, zip.toBuffer());
  const manifest = [...files].map(([name, bytes]) => sha(bytes) + '  ' + name + '\n').join('');
  files.set('SHA256SUMS.txt', Buffer.from(manifest));
  return { ...snapshot, publication: { event }, files };
}

async function readWeek(root, week) {
  const dir = join(root, week);
  const files = await readFiles(dir, [...rawFiles, 'publication.json', 'SHA256SUMS.txt', `AVA-1131-weekly-${week}.zip`]);
  const publication = JSON.parse(files.get('publication.json'));
  check(validEvents.has(publication.event), 'trigger');
  if (publication.baseline) files.set('github-baseline.json', await readFile(join(dir, 'github-baseline.json')));
  // The original, independently checked edition predates publication.json.
  const checks = new Set(files.get('SHA256SUMS.txt').toString().trim().split(/\r?\n/));
  for (const [name, bytes] of files) {
    if (name === 'SHA256SUMS.txt' || (publication.baseline && name === 'publication.json')) continue;
    check(checks.delete(sha(bytes) + '  ' + name), week + ' checksum ' + name);
  }
  check(checks.size === 0, week + ' unexpected checksum');
  return { ...verify(files, week), publication, files };
}

// Only the first publication for a week is frozen. The live dashboard may refresh independently.
export async function stageWeeks(pages, { history, pending, event, now = new Date() } = {}) {
  const weeks = new Map();
  const additions = [];
  async function stage(snapshot, saved) {
    const { week, files, ...view } = snapshot;
    await writeFiles(join(pages, 'archive', week), files);
    if (!saved && pending) {
      await writeFiles(join(pending, week), files);
      additions.push(week);
    }
    weeks.set(week, { ...view, week });
  }
  for (const root of [history, bundled].filter(Boolean)) {
    for (const dir of await readdir(root, { withFileTypes: true })) {
      check(dir.isDirectory() && datePattern.test(dir.name), 'unexpected history entry ' + dir.name);
      if (!weeks.has(dir.name)) await stage(await readWeek(root, dir.name), root === history);
    }
  }
  if (event) {
    const fresh = await captureWeek(pages, event);
    // A manual refresh on publication day must not take a delayed schedule's archive slot.
    const reserved = event === 'workflow_dispatch' && beijingTime(now).slice(0, 10) === fresh.week;
    if (!reserved && !weeks.has(fresh.week)) await stage(fresh, false);
  }
  return { weeks: [...weeks.values()].sort((a, b) => b.week.localeCompare(a.week)), additions };
}
