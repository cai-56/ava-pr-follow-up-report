import { readFile } from 'node:fs/promises';

export async function readWeeklyHighlights() {
  return JSON.parse(await readFile(new URL('../weekly-highlights.json', import.meta.url), 'utf8'));
}

function isPinnedSource(repository, { label, url }) {
  const source = new URL(url);
  const [, owner, repo, kind, commit, ...path] = source.pathname.split('/');
  return typeof label === 'string' && label.trim()
    && source.origin === 'https://github.com'
    && !source.username && !source.password
    && `${owner}/${repo}`.toLowerCase() === repository.toLowerCase()
    && kind === 'blob' && /^[a-f0-9]{40}$/.test(commit) && path.length > 0;
}

export function selectWeeklyHighlights(editions, { repository, weekEnd, mergedEvents }) {
  const edition = editions.find(item => item.repository.toLowerCase() === repository.toLowerCase()
    && item.weekEnd === weekEnd);
  if (!edition) return [];

  const mergedNumbers = new Set(mergedEvents.map(event => event.number));
  const seen = new Set();
  for (const entry of edition.entries) {
    if (!mergedNumbers.has(entry.number) || seen.has(entry.number)) {
      throw new Error(`Weekly highlight #${entry.number} is duplicated or missing from the verified merges for ${repository}.`);
    }
    seen.add(entry.number);
    if ([entry.heading, entry.change, entry.impact, entry.validation].some(value => typeof value !== 'string' || !value.trim())
      || !Array.isArray(entry.sources) || !entry.sources.length
      || entry.sources.some(source => !isPinnedSource(repository, source))) {
      throw new Error(`Weekly highlight #${entry.number} is missing text or a pinned source for ${repository}.`);
    }
  }
  return edition.entries;
}
