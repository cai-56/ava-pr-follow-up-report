import { githubDateQualifier } from './report.mjs';

const pageSize = 100;
const resultLimit = 1000;

async function searchActivity({ repository, kind, start, end, token, fetchImpl }) {
  const searchUrl = new URL('https://api.github.com/search/issues');
  const isMerge = kind === 'merged PR';
  const type = isMerge ? 'is:pr is:merged' : `is:${kind}`;
  const event = isMerge ? 'merged' : 'created';
  const query = `repo:${repository} ${type} ${githubDateQualifier(event, start, end)}`;
  searchUrl.search = new URLSearchParams({ q: query, sort: 'created', order: 'asc', per_page: String(pageSize) });
  const headers = { Accept: 'application/vnd.github+json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  async function readPage(page) {
    searchUrl.searchParams.set('page', String(page));
    const fetchPage = () => fetchImpl(searchUrl, { headers, signal: AbortSignal.timeout(15_000) });
    const first = await fetchPage().catch(error => {
      if (!(error instanceof TypeError) && error.name !== 'TimeoutError') throw error;
      return null;
    });
    const response = !first || first.status >= 500 ? await fetchPage() : first;
    if (!response.ok) throw new Error(`GitHub search for ${repository} ${kind} returned HTTP ${response.status}.`);
    const result = await response.json();
    if (result.incomplete_results !== false || !Number.isSafeInteger(result.total_count)
      || result.total_count < 0 || !Array.isArray(result.items)) {
      throw new Error(`GitHub search did not return a complete result for ${repository} ${kind}.`);
    }
    return result;
  }

  const firstPage = await readPage(1);
  const total = firstPage.total_count;
  if (total > resultLimit) {
    const seconds = (end.getTime() - start.getTime()) / 1000;
    if (seconds < 2) throw new Error(`Too many ${kind} results in one second for ${repository}.`);
    const midpoint = new Date(start.getTime() + Math.floor(seconds / 2) * 1000);
    const earlier = await searchActivity({ repository, kind, start, end: midpoint, token, fetchImpl });
    const later = await searchActivity({ repository, kind, start: midpoint, end, token, fetchImpl });
    return [...earlier, ...later];
  }

  const records = new Map();
  const expectedRepo = `https://api.github.com/repos/${repository.toLowerCase()}`;
  function addItems(items) {
    for (const item of items) {
      const timestamp = Date.parse(isMerge ? item.pull_request?.merged_at : item.created_at);
      if (!Number.isSafeInteger(item.number) || item.number <= 0 || records.has(item.number)
        || item.repository_url?.toLowerCase() !== expectedRepo
        || Boolean(item.pull_request) !== (kind !== 'issue')
        || !(timestamp >= start.getTime() && timestamp < end.getTime())) {
        throw new Error(`GitHub search returned an unexpected or duplicate ${kind} for ${repository}.`);
      }
      records.set(item.number, timestamp);
    }
  }

  addItems(firstPage.items);
  for (let page = 2; page <= Math.ceil(total / pageSize); page += 1) {
    const result = await readPage(page);
    if (result.total_count !== total) throw new Error(`GitHub search count changed for ${repository} ${kind}.`);
    addItems(result.items);
  }
  if (records.size !== total) throw new Error(`GitHub search results are missing records for ${repository} ${kind}.`);
  return [...records];
}

async function reconcile({ repository, period, kind, ava, count, expectedTimes, token, fetchImpl }) {
  if (!Array.isArray(ava) || ava.length !== count || new Set(ava).size !== count
    || ava.some(number => !Number.isSafeInteger(number) || number <= 0)) {
    throw new Error(`AVA count and record numbers differ for ${repository} ${kind}.`);
  }
  const githubRows = await searchActivity({ repository, kind, ...period, token, fetchImpl });
  const githubByNumber = new Map(githubRows);
  const github = [...githubByNumber.keys()];
  const avaSet = new Set(ava);
  if (githubByNumber.size !== githubRows.length) throw new Error(`GitHub search returned duplicate ${kind} numbers for ${repository}.`);
  const avaOnly = ava.filter(number => !githubByNumber.has(number));
  const githubOnly = github.filter(number => !avaSet.has(number));
  if (avaOnly.length || githubOnly.length) {
    const preview = numbers => numbers.slice(0, 12).join(', ') || 'none';
    throw new Error(`Weekly activity mismatch for ${repository} ${kind}: AVA-only ${avaOnly.length} [${preview(avaOnly)}], GitHub-only ${githubOnly.length} [${preview(githubOnly)}].`);
  }
  const byNumber = (a, b) => a - b;
  const comparison = { ava: ava.sort(byNumber), github: github.sort(byNumber) };
  if (!expectedTimes) return comparison;
  const events = comparison.ava.map(number => {
    const avaTime = expectedTimes.get(number);
    const githubTime = githubByNumber.get(number);
    if (avaTime !== githubTime) throw new Error(`Weekly merge time mismatch for ${repository} #${number}.`);
    return { number, mergedAt: new Date(githubTime).toISOString() };
  });
  return { ...comparison, events };
}

export async function verifyWeeklyActivity({ repository, period, activity, mergedRecords, token, fetchImpl = fetch }) {
  const options = { repository, period, token, fetchImpl };
  const [issues, pullRequests, mergedPullRequests] = await Promise.all([
    reconcile({ ...options, kind: 'issue', ava: JSON.parse(activity.issue_numbers), count: activity.new_issues }),
    reconcile({ ...options, kind: 'pr', ava: JSON.parse(activity.pr_numbers), count: activity.new_prs }),
    reconcile({
      ...options,
      kind: 'merged PR',
      ava: mergedRecords.map(row => row.number),
      count: activity.merged_prs,
      expectedTimes: new Map(mergedRecords.map(row => [row.number, Date.parse(row.merged_at)])),
    }),
  ]);
  return {
    repository,
    periodStart: period.start.toISOString(),
    periodEndExclusive: period.end.toISOString(),
    verifiedAt: new Date().toISOString(),
    issues,
    pullRequests,
    mergedPullRequests,
  };
}
