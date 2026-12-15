import { cp, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { selectWeeklyHighlights } from './weekly-highlights.mjs';

const week = '2026-12-14';
const folder = new URL('../archive/' + week + '/', import.meta.url);
const read = async name => JSON.parse(await readFile(new URL(name, folder), 'utf8'));

function escape(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function card(report) {
  const { id, name, activityLinks, counts, weeklyMerged, snapshotAt, focus } = report;
  const totals = [
    ['新建 Issue', counts.issues, activityLinks.issues],
    ['新建 PR', counts.prs, activityLinks.prs],
    ['合入 PR', weeklyMerged.count, activityLinks.merged],
  ];
  const links = totals.map(([label, count, url]) =>
    `<a href="${escape(url)}" aria-label="在 GitHub 核对 ${name} ${label} ${count} 条"><span>${label} ↗</span><strong class="mono">${count}</strong></a>`);
  return `<article class="archive-repo">
    <div class="section-title"><h2>${name}</h2><span class="small">采集于 ${escape(snapshotAt.slice(5))}</span></div>
    <div class="archive-counts">${links.join('')}</div>
    <p>${escape(report.outcomes.mergeText)}</p>
    <p>建议先看 <a href="https://github.com/${escape(report.repository)}/pull/${focus.number}">#${focus.number}</a> · ${escape(focus.reason)}</p>
    <div class="archive-files">
      <a class="utility" href="reports/${id}.md" download>原始周报 ↓</a>
      <a class="utility" href="reports/${id}-activity-audit.json" download>对账 JSON ↓</a>
    </div>
  </article>`;
}

function highlight(entry) {
  const facts = [['改了什么', entry.change], ['谁会受益', entry.impact], ['验证范围', entry.validation]];
  return `<li id="pr-${entry.number}" class="highlight-card">
    <h3 class="highlight-title"><a class="pr-link" href="https://github.com/inclusionAI/Avernet/pull/${entry.number}"><span class="pr-number mono">#${entry.number}</span> ${escape(entry.heading)} ↗</a></h3>
    <dl class="highlight-details">${facts.map(([label, value]) =>
      `<div class="highlight-fact"><dt>${label}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl>
    <div class="review-evidence">${entry.sources.map(s =>
      `<a class="utility" href="${escape(s.url)}">${escape(s.label)} ↗</a>`).join('')}</div>
  </li>`;
}

// Only the reading page gets the editorial notes. Keep the scheduled files byte-for-byte intact.
export async function publishArchive(pages, editions) {
  const dir = join(pages, 'archive', week);
  const { reports, runUrl } = await read('reports.json');
  const audit = await read('reports/avernet-activity-audit.json');
  const entries = selectWeeklyHighlights(editions, {
    weekEnd: week, repository: audit.repository, mergedEvents: audit.mergedPullRequests.events,
  });
  await cp(folder, dir, { recursive: true });
  await writeFile(join(dir, 'index.html'), `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>2026 年 12 月 14 日周报 · Avernet 与 Raft Engine</title>
  <link rel="stylesheet" href="../../style.css">
  <link rel="stylesheet" href="../../archive.css">
</head>
<body>
  <header class="masthead">
    <div class="masthead-inner">
      <a class="brand" href="../../"><span class="brand-mark" aria-hidden="true">A</span>AVA 周报</a>
      <a class="utility" href="../../">返回最新周报 →</a>
    </div>
  </header>
  <main class="shell archive">
    <div class="intro">
      <div>
        <p class="edition">2026 年 · 定时发布归档</p>
        <h1>12 月 14 日周报</h1>
      </div>
      <a class="download-archive" href="AVA-1131-weekly-${week}.zip" download>下载原始归档 ZIP ↓</a>
    </div>
    <p class="scope">统计周期为北京时间 12 月 7 日 00:00 至 12 月 14 日 00:00，不含结束时刻。点击数字可在 GitHub 核对。</p>
    <section class="archive-cards" aria-label="两个仓库的定时快照">${reports.map(card).join('')}</section>
    <aside class="provenance" aria-label="运行与校验">
      <span>计划于 12 月 14 日 09:30 执行，实际于 12 月 15 日 00:12:46 启动，00:13:49 发布。</span>
      <div class="archive-files">
        <a class="utility" href="${escape(runUrl)}">定时运行 ↗</a>
        <a class="utility" href="reports.json" download>原始快照 ↓</a>
        <a class="utility" href="github-baseline.json" download>独立查询 ↓</a>
        <a class="utility" href="SHA256SUMS.txt">SHA-256 校验值</a>
      </div>
    </aside>
    <section class="section" id="weekly-highlights" aria-labelledby="highlights-heading">
      <h2 id="highlights-heading">Avernet · 三条精选 PR 解读</h2>
      <p class="scope">12 月 15 日补充。以下解读依据合入时的源码和测试，保留原始周报供对照。</p>
      <ul class="highlight-list">${entries.map(highlight).join('\n')}</ul>
    </section>
  </main>
</body>
</html>
`, 'utf8');
}
