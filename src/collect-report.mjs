import { readFile } from 'node:fs/promises';
import { AVA } from '@antv/ava';
import { renderReport, sqlTime, withFollowUpParameters } from './report.mjs';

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
    const activity = await ava.query(activitySql
      .replaceAll('{{WEEK_START_UTC}}', sqlTime(period.start))
      .replaceAll('{{WEEK_END_UTC}}', sqlTime(period.end)));
    const followUps = await ava.query(withFollowUpParameters(followUpSql, snapshotAt, firstContributorLabel), {
      maxRows: 10_000,
      maxResultBytes: 4 * 1024 * 1024,
    });
    if (activity.truncated || followUps.truncated || activity.data.length !== 1) {
      throw new Error('AVA did not return complete report results.');
    }
    return renderReport({ repository, period, snapshotAt, activity: activity.data[0], followUps: followUps.data, firstContributorLabel });
  } finally {
    await ava.dispose();
  }
}
