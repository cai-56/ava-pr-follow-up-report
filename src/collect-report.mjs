import { readFile } from 'node:fs/promises';
import { AVA } from '@antv/ava';
import { verifyWeeklyActivity } from './activity-audit.mjs';
import { collectPriorityReviews } from './review-status.mjs';
import { beijingTime, renderReport, selectPriority, withFollowUpParameters, withWeekParameters } from './report.mjs';
import { readWeeklyHighlights, selectWeeklyHighlights } from './weekly-highlights.mjs';

export async function collectReport({ repository, period, firstContributorLabel = '' }) {
  const token = process.env.GH_TOKEN?.trim() || process.env.GITHUB_TOKEN?.trim();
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
    const activity = await ava.query(withWeekParameters(activitySql, period));
    const followUps = await ava.query(withFollowUpParameters(followUpSql, period, snapshotAt, firstContributorLabel), {
      maxRows: 10_000,
      maxResultBytes: 4 * 1024 * 1024,
    });
    if (activity.truncated || followUps.truncated || activity.data.length !== 1) {
      throw new Error('AVA did not return complete report results.');
    }
    const weeklyActivity = activity.data[0];
    const mergedRecords = JSON.parse(weeklyActivity.merged_records);
    const priorityItems = selectPriority(followUps.data);
    const [activityAudit, reviews, editions] = await Promise.all([
      verifyWeeklyActivity({ repository, period, activity: weeklyActivity, mergedRecords, token }),
      collectPriorityReviews(repository, priorityItems, token),
      readWeeklyHighlights(),
    ]);
    const highlights = selectWeeklyHighlights(editions, {
      repository,
      weekEnd: beijingTime(period.end).slice(0, 10),
      mergedEvents: activityAudit.mergedPullRequests.events,
    });
    return renderReport({
      repository, period, snapshotAt, activity: weeklyActivity, followUps: followUps.data,
      firstContributorLabel, priorityItems, reviews, activityAudit, mergedRecords, highlights,
    });
  } finally {
    await ava.dispose();
  }
}
