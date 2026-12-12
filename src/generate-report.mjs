import { appendFile, mkdir, writeFile } from 'node:fs/promises';
import { collectReport } from './collect-report.mjs';
import { parseRepository, reportPeriod } from './report.mjs';

const repository = parseRepository(process.env.REPORT_REPOSITORY || 'inclusionAI/Avernet');
const period = reportPeriod(new Date(), process.env.REPORT_WEEK_END?.trim());
const firstContributorLabel = process.env.REPORT_FIRST_CONTRIBUTOR_LABEL?.trim() || '';
const { markdown, summary, data } = await collectReport({ repository, period, firstContributorLabel });

await mkdir('output', { recursive: true });
await Promise.all([
  writeFile('output/report.md', markdown, 'utf8'),
  writeFile('output/report.json', JSON.stringify(data), 'utf8'),
  writeFile('output/activity-audit.json', JSON.stringify(data.activityAudit, null, 2) + '\n', 'utf8'),
]);
if (process.env.GITHUB_STEP_SUMMARY) {
  await appendFile(process.env.GITHUB_STEP_SUMMARY, `${summary}\n完整周报见本次运行的 \`weekly-pr-follow-up\` 产物。\n`, 'utf8');
}
console.log(data.rows
  ? `Wrote output/report.md and output/report.json with ${data.rows.length} follow-up items.`
  : 'This period predates the repository. Wrote a coverage notice without activity counts.');
