import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { selectWeeklyHighlights } from './weekly-highlights.mjs';
import { stageWeeks } from './weekly-snapshots.mjs';

const site = name => readFile(new URL('../site/' + name, import.meta.url), 'utf8');
const styles = Promise.all([site('style.css'), site('archive.css')]).then(parts => parts.join('\n'));

function escape(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

const dateLabel = date => Number(date.slice(5, 7)) + ' 月 ' + Number(date.slice(8, 10)) + ' 日';
const trigger = publication => publication.event === 'schedule' ? '定时发布' : '手动发布';
function periodText(report) {
  return `北京时间 ${report.periodStart.slice(0, 16)} 至 ${report.periodEnd.slice(0, 16)}，不含结束时刻。`;
}

function card(report) {
  const { id, name, activityLinks, counts, weeklyMerged, snapshotAt, focus, weeklyBrief } = report;
  const discussion = focus && report.rows?.find(pr => pr.number === focus.number)?.review?.discussion;
  const changes = weeklyBrief ? `<p>${escape(weeklyBrief.text)}</p>
    ${weeklyMerged.count ? '<p class="small">按标题或标签归类，合入不代表已发布。</p>' : ''}
    <ul class="archive-issues">${weeklyBrief.issues.map(issue =>
      `<li><a href="https://github.com/${escape(report.repository)}/issues/${escape(issue.number)}">#${escape(issue.number)} ${escape(issue.title)}</a> · ${escape(issue.state)}</li>`
    ).join('')}</ul>` : '';
  const totals = [
    ['新建 Issue', counts.issues, activityLinks.issues],
    ['新建 PR', counts.prs, activityLinks.prs],
    ['合入 PR', weeklyMerged.count, activityLinks.merged],
  ];
  const links = totals.map(([label, count, url]) =>
    `<a href="${escape(url)}" aria-label="在 GitHub 核对 ${escape(name)} ${label} ${count} 条"><span>${label} ↗</span><strong class="mono">${count}</strong></a>`);
  const action = focus
    ? `建议先看 <a href="https://github.com/${escape(report.repository)}/pull/${escape(focus.number)}">#${escape(focus.number)}</a> · ${escape(focus.reason)}。${escape(focus.action)}`
    : '本次没有可推荐的优先跟进项，可从周报查看完整清单。';
  return `<article class="archive-repo">
    <div class="section-title"><h2>${escape(name)}</h2><span class="small">采集于 ${escape(snapshotAt.slice(0, 16))}</span></div>
    <p class="lead-action">${action}</p>
    <div class="archive-counts">${links.join('')}</div>
    ${changes}
    <p>${escape(report.outcomes.mergeText)}</p>
    ${report.priorityNote ? `<p class="small">${escape(report.priorityNote)}</p>` : ''}
    ${discussion && /^https:\/\/github\.com\//.test(discussion.url) ? `<a class="utility" href="${escape(discussion.url)}">查看普通评论 ↗</a>` : ''}
    <div class="archive-files">
      <a class="utility" href="reports/${id}.md" download>原始周报 ↓</a>
      <a class="utility" href="reports/${id}-activity-audit.json" download>对账 JSON ↓</a>
    </div>
  </article>`;
}

function highlight(entry, repository) {
  const facts = [['改了什么', entry.change], ['谁会受益', entry.impact], ['验证范围', entry.validation]];
  return `<li id="pr-${entry.number}" class="highlight-card">
    <h3 class="highlight-title"><a class="pr-link" href="https://github.com/${escape(repository)}/pull/${entry.number}"><span class="pr-number mono">#${entry.number}</span> ${escape(entry.heading)} ↗</a></h3>
    <dl class="highlight-details">${facts.map(([label, value]) =>
      `<div class="highlight-fact"><dt>${label}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl>
    <div class="review-evidence">${entry.sources.map(s =>
      `<a class="utility" href="${escape(s.url)}">${escape(s.label)} ↗</a>`).join('')}</div>
  </li>`;
}

async function page(title, content, dated = false) {
  const home = dated ? '../../' : '../';
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} · AVA 周报</title>
  <style>${await styles}</style>
</head>
<body>
  <header class="masthead">
    <div class="masthead-inner">
      <a class="brand" href="${home}"><span class="brand-mark" aria-hidden="true">A</span>AVA 周报</a>
      <nav class="masthead-links" aria-label="周报导航">
        ${dated ? '<a class="utility" href="../">历期周报</a>' : ''}
        <a class="utility" href="${home}">最新周报 →</a>
      </nav>
    </div>
  </header>
  <main class="shell archive">${content}</main>
</body>
</html>
`;
}

function editionPage({ week, reports, publication, runUrl, selections }, older, newer) {
  const title = dateLabel(week) + '周报';
  const zip = `AVA-1131-weekly-${week}.zip`;
  return page(week.slice(0, 4) + ' 年 ' + title, `
    <div class="intro">
      <div>
        <p class="edition">${week.slice(0, 4)} 年 · ${trigger(publication)}归档</p>
        <h1>${title}</h1>
      </div>
      <a class="download-archive" href="${zip}" download>下载原始归档 ZIP ↓</a>
    </div>
    <p class="scope">${escape(periodText(reports[0]))}点击数字可在 GitHub 核对。</p>
    <section class="archive-cards" aria-label="两个仓库的发布快照">${reports.map(card).join('')}</section>
    <aside class="provenance" aria-label="运行与校验">
      <span>${escape(publication.note || '开放状态以采集时为准，原始文件按期保留。')}</span>
      <div class="archive-files">
        <a class="utility" href="${escape(runUrl)}">${trigger(publication)}记录 ↗</a>
        <a class="utility" href="reports.json" download>原始快照 ↓</a>
        ${publication.baseline ? '<a class="utility" href="github-baseline.json" download>独立查询 ↓</a>' : ''}
        <a class="utility" href="SHA256SUMS.txt">SHA-256 校验值</a>
      </div>
    </aside>
    ${selections.length ? `<section class="section" id="weekly-highlights" aria-labelledby="highlights-heading">
      <h2 id="highlights-heading">本周精选 PR 解读</h2>
      <p class="scope">${escape(publication.editorialNote || '')}解读依据合入时的源码和测试，保留原始周报供对照。</p>
      <ul class="highlight-list">${selections.map(({ entry, repository }) => highlight(entry, repository)).join('\n')}</ul>
    </section>` : ''}
    <nav class="week-nav" aria-label="切换周报">
      ${older ? `<a href="../${older.week}/">← 上一期 · ${dateLabel(older.week)}</a>` : ''}
      <a href="../">全部归档</a>
      ${newer ? `<a href="../${newer.week}/">下一期 · ${dateLabel(newer.week)} →</a>` : ''}
    </nav>`, true);
}

function indexRow({ week, reports, publication, selections }) {
  return `<li class="week-item">
    <div class="week-stamp">
      <span class="edition">${week.slice(0, 4)} 年 · ${trigger(publication)}</span>
      <h2><a href="${week}/">${dateLabel(week)}刊 →</a></h2>
      <p class="small">${reports[0].periodStart.slice(5, 10)} 至 ${week.slice(5)}</p>
    </div>
    <div class="week-summary">
      ${reports.map(r => `<p><strong>${escape(r.name)}</strong> 新建 Issue ${r.counts.issues} · 新建 PR ${r.counts.prs} · 合入 PR ${r.weeklyMerged.count}</p>`).join('')}
      ${selections.length ? `<a href="${week}/#weekly-highlights" class="week-feature">${selections.length} 条精选 · ${escape(selections[0].entry.heading)} ↗</a>` : ''}
    </div>
  </li>`;
}

export async function publishArchive(pages, editions, options) {
  const { weeks, additions } = await stageWeeks(pages, options);
  for (const [i, item] of weeks.entries()) {
    item.selections = item.audits.flatMap(({ repository, mergedPullRequests }) =>
      selectWeeklyHighlights(editions, { repository, weekEnd: item.week, mergedEvents: mergedPullRequests.events })
        .map(entry => ({ entry, repository })));
    const html = await editionPage(item, weeks[i + 1], weeks[i - 1]);
    await writeFile(join(pages, 'archive', item.week, 'index.html'), html);
  }
  const index = await page('历期周报', `
    <div class="intro"><h1>历期周报</h1><span class="edition">共 ${weeks.length} 期</span></div>
    <p class="scope">每期统计截至刊期当天零点的前七天，按北京时间计算。点击刊期查看当时的维护建议、原始周报和对账文件。</p>
    <ol class="week-list">${weeks.map(indexRow).join('\n')}</ol>`);
  await writeFile(join(pages, 'archive', 'index.html'), index);
  return { dates: weeks.map(w => w.week), additions };
}

export async function publishHome(pages, { runUrl, reports }, dates, event) {
  const week = reports[0].periodEnd.slice(0, 10);
  const archived = dates.includes(week);
  const current = archived ? `archive/${week}/` : 'archive/';
  const archiveLabel = archived ? '本期归档' : '历期归档';
  const runLabel = event === 'schedule' ? '定时运行' : event === 'workflow_dispatch'
    ? (archived ? '手动刷新' : '手动刷新 · 本期待归档') : '运行记录';
  const summary = `<section id="static-summary" aria-label="两库周报摘要">
    <p class="scope">${escape(periodText(reports[0]))}点击数字可在 GitHub 核对。</p>
    <div class="archive-cards">${reports.map(card).join('')}</div>
    <div class="provenance">
      <div class="archive-files">
        <a class="utility" href="${current}">${archiveLabel} →</a>
        <a class="utility" href="${escape(runUrl)}">${runLabel} ↗</a>
        <a class="utility" href="reports/empty-week.md">真实空周样例 ↓</a>
      </div>
      <span id="load-status" role="status">摘要可直接阅读，载入交互版后可切换仓库与筛选。</span>
    </div>
  </section>`;
  const css = await styles;
  const html = (await site('index.html'))
    .replace('src="dashboard.js"', `src="dashboard.js?run=${encodeURIComponent(runUrl.split('/').pop())}"`)
    .replace('<!-- styles -->', () => `<style>${css}</style>`)
    .replace('<!-- summary -->', () => summary)
    .replace('<!-- trigger -->', runLabel)
    .replace('<!-- current -->', () => `<a class="utility" href="${current}">${archiveLabel} ↗</a>`);
  await writeFile(join(pages, 'index.html'), html);
}
