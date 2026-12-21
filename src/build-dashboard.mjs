import { appendFile, cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { collectReport } from './collect-report.mjs';
import { beijingTime, renderHighlightsArchive, reportPeriod } from './report.mjs';
import { readWeeklyHighlights } from './weekly-highlights.mjs';
import { publishArchive, publishHome } from './publish-archive.mjs';
import { targets } from './weekly-snapshots.mjs';

const now = new Date();
const period = reportPeriod(now);
const expectedEnd = beijingTime(period.end);
const project = 'https://github.com/cai-56/ava-pr-follow-up-report';
const runId = process.env.GITHUB_RUN_ID ?? '';
const runUrl = /^\d+$/.test(runId) ? `${project}/actions/runs/${runId}` : `${project}/actions`;
const primary = process.env.DASHBOARD_REUSE_REPORT === '1'
  ? JSON.parse(await readFile('output/report.json', 'utf8'))
  : null;

const reports = await Promise.all(targets.map(async target => {
  const reuse = primary?.activityAudit
    && primary.repository.toLowerCase() === target.repository.toLowerCase()
    && primary.firstContributorLabel === target.firstContributorLabel
    && primary.periodEnd === expectedEnd;
  const result = reuse
    ? { data: primary, markdown: await readFile('output/report.md', 'utf8') }
    : await collectReport({ ...target, period });
  return { target, ...result };
}));

await mkdir('output/pages/reports', { recursive: true });
await cp(new URL('../site', import.meta.url), 'output/pages', { recursive: true });
await cp(new URL('../examples/verified/empty/report.md', import.meta.url), 'output/pages/reports/empty-week.md');
await cp(new URL('../examples/verified/empty/activity-audit.json', import.meta.url), 'output/pages/reports/empty-week-audit.json');
const editions = await readWeeklyHighlights();
await writeFile('output/pages/reports/highlights.md', renderHighlightsArchive(editions), 'utf8');
await Promise.all(reports.flatMap(({ target, data, markdown }) => [
  writeFile(`output/pages/reports/${target.id}.md`, markdown, 'utf8'),
  writeFile(`output/pages/reports/${target.id}-activity-audit.json`, JSON.stringify(data.activityAudit, null, 2) + '\n', 'utf8'),
]));
const dashboard = {
  runUrl,
  reports: reports.map(({ target, data: { activityAudit, ...data } }) => ({
    ...data, id: target.id, name: target.name, activityAudited: Boolean(activityAudit),
  })),
};
await writeFile('output/pages/reports.json', JSON.stringify(dashboard), 'utf8');
const { dates, additions } = await publishArchive('output/pages', editions, {
  now,
  history: process.env.ARCHIVE_HISTORY,
  pending: process.env.ARCHIVE_PENDING,
  event: process.env.GITHUB_EVENT_NAME,
});
await publishHome('output/pages', dashboard, dates, process.env.GITHUB_EVENT_NAME);
console.log('Published editions:', dates.join(', '), 'to persist:', additions.join(', ') || 'none');
if (process.env.GITHUB_OUTPUT) {
  await appendFile(process.env.GITHUB_OUTPUT, `new_editions=${additions.length > 0}\n`);
}
console.log(`Wrote public snapshots for ${reports.map(({ target }) => target.repository).join(', ')}.`);
