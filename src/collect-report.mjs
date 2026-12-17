import { readFile } from 'node:fs/promises';
import { AVA } from '@antv/ava';
import { verifyWeeklyActivity } from './activity-audit.mjs';
import { collectPriorityReviews } from './review-status.mjs';
import { beijingTime, renderReport, withFollowUpParameters, withWeekParameters } from './report.mjs';
import { selectCandidates } from './priority.mjs';
import { readWeeklyHighlights, selectWeeklyHighlights } from './weekly-highlights.mjs';

export async function repositoryCreation(repository, token, request = fetch) {
  const headers = { Accept: 'application/vnd.github+json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const read = () => request(`https://api.github.com/repos/${repository}`, {
    headers, signal: AbortSignal.timeout(15_000),
  });
  const first = await read().catch(() => null);
  const response = !first || first.status >= 500 ? await read() : first;
  if (!response.ok) throw new Error(`Cannot verify repository creation for ${repository} (HTTP ${response.status}).`);
  const info = await response.json();
  if (info.full_name?.toLowerCase() !== repository.toLowerCase() || info.private !== false
    || typeof info.created_at !== 'string' || !Number.isFinite(Date.parse(info.created_at))) {
    throw new Error(`Could not verify public repository identity and creation time for ${repository}.`);
  }
  return new Date(info.created_at);
}

export function beforeCreationReport(repository, period, createdAt) {
  if (createdAt < period.end) return null;
  const periodStart = beijingTime(period.start);
  const periodEnd = beijingTime(period.end);
  const summary = [
    '# 待跟进 PR 周报', '',
    `[${repository}](https://github.com/${repository}) · ${periodStart}（含）至 ${periodEnd}（不含），北京时间。`, '',
    `此时仓库尚未建立，不计为空周。请选取[建仓时间](https://api.github.com/repos/${repository})（${beijingTime(createdAt)}，北京时间）之后的周一作为截止日。`,
    '',
  ].join('\n');
  const activityAudit = {
    repository, status: 'before-creation', repositoryCreatedAt: createdAt.toISOString(),
    periodStart: period.start.toISOString(), periodEndExclusive: period.end.toISOString(),
  };
  return { summary, markdown: summary, data: { repository, periodStart, periodEnd, activityAudit } };
}

export async function collectReport({ repository, period, firstContributorLabel = '' }) {
  const token = process.env.GH_TOKEN?.trim() || process.env.GITHUB_TOKEN?.trim();
  const createdAt = await repositoryCreation(repository, token);
  const unavailable = beforeCreationReport(repository, period, createdAt);
  if (unavailable) return unavailable;
  const source = {
    type: 'github',
    options: {
      repository,
      since: new Date(period.start.getTime() - 1000).toISOString(),
      timeoutMs: 110_000,
      token,
    },
  };
  const ava = new AVA({ llm: { model: 'unused' }, engine: { type: 'duckdb' } });
  try {
    console.log(`Loading ${repository} using AVA GitHub source.`);
    try {
      await ava.source(source);
    } catch (error) {
      if (!/GitHub loading exceeded timeoutMs|GitHub request failed/i.test(error.message)) throw error;
      console.warn('GitHub pagination failed. Retrying the AVA load once.');
      await ava.source(source);
    }
    const snapshotAt = new Date();
    const [followUpSql, activitySql] = await Promise.all([
      readFile(new URL('../follow-up.sql', import.meta.url), 'utf8'),
      readFile(new URL('../weekly-activity.sql', import.meta.url), 'utf8'),
    ]);
    const activity = await ava.query(withWeekParameters(activitySql, period), { maxResultBytes: 8 * 1024 * 1024 });
    const followUps = await ava.query(withFollowUpParameters(followUpSql, period, snapshotAt, firstContributorLabel), {
      maxRows: 10_000,
      maxResultBytes: 4 * 1024 * 1024,
    });
    if (activity.truncated || followUps.truncated || activity.data.length !== 1) {
      throw new Error('AVA did not return complete report results.');
    }
    const weeklyActivity = activity.data[0];
    const mergedRecords = JSON.parse(weeklyActivity.merged_records);
    const candidates = selectCandidates(followUps.data);
    const [activityAudit, reviews, editions] = await Promise.all([
      verifyWeeklyActivity({ repository, period, activity: weeklyActivity, mergedRecords, token }),
      collectPriorityReviews(repository, candidates, token),
      readWeeklyHighlights(),
    ]);
    activityAudit.repositoryCreatedAt = createdAt.toISOString();
    const highlights = selectWeeklyHighlights(editions, {
      repository,
      weekEnd: beijingTime(period.end).slice(0, 10),
      mergedEvents: activityAudit.mergedPullRequests.events,
    });
    return renderReport({
      repository, period, snapshotAt, activity: weeklyActivity, followUps: followUps.data,
      firstContributorLabel, candidates, reviews, activityAudit, mergedRecords, highlights,
    });
  } finally {
    await ava.dispose();
  }
}
