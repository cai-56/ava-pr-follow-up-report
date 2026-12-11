const element = id => document.getElementById(id);
const pageSize = 20;
const filters = [...document.querySelectorAll('[data-filter]')];
const numberFormat = new Intl.NumberFormat('zh-CN');
let current;
let filter = 'all';
let limit = pageSize;

function node(tag, className, text) {
  const value = document.createElement(tag);
  if (className) value.className = className;
  if (text !== undefined) value.textContent = text;
  return value;
}

function prLink(pr) {
  const link = node('a', 'pr-link');
  link.href = pr.url;
  link.append(node('span', 'pr-number mono', '#' + pr.number), document.createTextNode(' ' + pr.title));
  return link;
}

function reasons(pr) {
  const group = node('div', 'badges');
  if (pr.newcomer) {
    const badge = node('span', 'badge badge-new', pr.newcomerOpenedThisWeek ? '本期新开 · 首次贡献者' : '首次贡献者');
    badge.title = pr.newcomerSource === 'label'
      ? '仓库标签 ' + current.firstContributorLabel
      : 'GitHub 作者关系';
    group.append(badge);
  }
  if (pr.overdue) {
    const label = pr.reachedThresholdThisWeek ? '本期满 14 天未更新' : '长期未更新';
    group.append(node('span', 'badge badge-old', label));
  }
  if (pr.isDraft === true) group.append(node('span', 'badge badge-draft', '草稿'));
  return group;
}

function priorityRow(pr) {
  const item = node('li', pr.newcomer ? 'priority-row newcomer' : 'priority-row');
  const body = node('div', 'priority-body');
  body.append(prLink(pr));
  if (pr.review) {
    const state = node('p', 'review-state', pr.review.status);
    if (pr.review.blocker) state.append(document.createTextNode(' · ' + pr.review.blocker));
    body.append(state);
  }
  body.append(node('p', 'action', pr.action));
  if (pr.review) {
    const evidence = node('div', 'review-evidence');
    for (const source of pr.review.evidence) {
      const link = node('a', 'utility', source.label);
      link.href = source.url;
      evidence.append(link);
    }
    body.append(evidence);
  }
  const meta = node('div', 'priority-meta');
  meta.append(reasons(pr), node('span', 'age mono', pr.idleDays + ' 天'));
  item.append(body, meta);
  return item;
}

function completeRow(pr) {
  const item = node('li', 'complete-row');
  const body = node('div', 'pr-body');
  body.append(prLink(pr), node('p', 'pr-author', pr.author ? '@' + pr.author : '作者未知'));
  const age = node('div', 'age mono', pr.idleDays + ' 天');
  if (pr.updatedAt) {
    const date = node('small', '', pr.updatedAt.slice(0, 10));
    date.title = '最后更新 ' + pr.updatedAt + ' UTC';
    age.append(date);
  }
  item.append(body, reasons(pr), age);
  return item;
}

function renderList() {
  const search = element('search').value.trim().toLowerCase();
  const matching = current.rows.filter(pr => {
    const matchesFilter = filter === 'all' || (filter === 'week'
      ? pr.reachedThresholdThisWeek || pr.newcomerOpenedThisWeek
      : pr[filter]);
    if (!matchesFilter) return false;
    if (!search) return true;
    return ('#' + pr.number).includes(search)
      || pr.title.toLowerCase().includes(search)
      || (pr.author ?? '').toLowerCase().includes(search);
  });
  const shown = matching.slice(0, limit);
  element('rows').replaceChildren(...shown.map(completeRow));
  element('list-empty').hidden = matching.length > 0;
  element('more').hidden = shown.length === matching.length;
  element('visible-count').textContent = '显示 ' + shown.length + ' / ' + matching.length + ' 条';
}

function showWeeklyHighlights(highlights = []) {
  const section = element('weekly-highlights');
  if (!section) return;
  section.hidden = highlights.length === 0;
  element('highlight-items').replaceChildren(...highlights.map(entry => {
    const card = node('li', 'highlight-card');
    const heading = node('h3', 'highlight-title');
    heading.append(prLink({ ...entry, title: entry.heading }));
    const details = node('dl', 'highlight-details');
    const fields = [
      ['改了什么', entry.change],
      ['谁会受益', entry.impact],
      ['验证范围', entry.validation],
    ];
    for (const [label, value] of fields) {
      const field = node('div', 'highlight-fact');
      field.append(node('dt', '', label), node('dd', '', value));
      details.append(field);
    }
    const sources = node('div', 'review-evidence');
    for (const source of entry.sources) {
      const link = node('a', 'utility', source.label);
      link.href = source.url;
      sources.append(link);
    }
    card.append(heading, details, sources);
    return card;
  }));
}

function showWeeklyMerges(report) {
  const section = element('weekly-merges');
  if (!section) return;
  const merges = report.weeklyMerged;
  section.hidden = !merges;
  if (!merges) return;

  element('check-merged').href = report.activityLinks.merged;
  const total = merges.count ? '共合入 ' + numberFormat.format(merges.count) + ' 个 PR。' : '本周没有合入 PR。';
  const recent = merges.count > merges.recent.length ? '显示最近 ' + merges.recent.length + ' 条。' : '';
  element('merge-count').textContent = total + recent;
  const rows = element('recent-merges');
  rows.hidden = merges.recent.length === 0;
  rows.replaceChildren(...merges.recent.map(pr => {
    const row = node('li', 'complete-row');
    const time = node('time', 'age mono', pr.mergedAt.slice(0, 16));
    time.dateTime = pr.mergedAtUtc;
    time.title = '合入时间（北京时间）';
    row.append(prLink(pr), time);
    return row;
  }));
}

function showReport(report) {
  current = report;
  filter = 'all';
  limit = pageSize;
  element('search').value = '';
  for (const button of filters) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
    if (button.dataset.filter === 'week') button.hidden = !report.currentWeek;
  }
  for (const button of element('repositories').children) {
    button.setAttribute('aria-pressed', String(button.dataset.repository === report.id));
  }
  const source = element('source-repo');
  source.href = 'https://github.com/' + report.repository;
  source.textContent = report.repository;
  element('period').textContent = report.periodStart.slice(0, 16) + ' → ' + report.periodEnd.slice(0, 16);
  element('snapshot').textContent = report.snapshotAt;
  element('markdown-link').href = 'reports/' + report.id + '.md';
  const auditLink = element('activity-audit-link');
  auditLink?.toggleAttribute('hidden', !report.activityAudited);
  if (auditLink && report.activityAudited) auditLink.href = 'reports/' + report.id + '-activity-audit.json';
  for (const [key, count] of Object.entries(report.counts)) {
    element('count-' + key).textContent = numberFormat.format(count);
  }
  for (const key of ['issues', 'prs']) {
    const link = element('check-' + key);
    if (!link) continue;
    const href = report.activityLinks?.[key];
    link.parentElement.hidden = !href;
    if (href) link.href = href;
    else link.removeAttribute('href');
  }
  const weeklyMetrics = [
    ['week-reached-threshold', report.currentWeek?.reachedThreshold, '本期满 14 天'],
    ['week-newcomer-opened', report.currentWeek?.newcomerOpened, '本期新开'],
  ];
  for (const [id, count, label] of weeklyMetrics) {
    const metric = element(id);
    if (!metric) continue;
    metric.hidden = count === undefined;
    if (count !== undefined) metric.textContent = label + ' ' + numberFormat.format(count) + ' 个';
  }
  const rowsByNumber = new Map(report.rows.map(pr => [pr.number, pr]));
  const priority = report.priority.map(number => rowsByNumber.get(number));
  element('priority').replaceChildren(...priority.map(priorityRow));
  element('priority-empty').hidden = priority.length > 0;
  showWeeklyHighlights(report.highlights);
  showWeeklyMerges(report);
  renderList();
}

async function start() {
  try {
    const response = await fetch('reports.json');
    if (!response.ok) throw new Error('Report snapshot is unavailable.');
    const { runUrl, reports } = await response.json();
    const requested = new URLSearchParams(location.search).get('repo');
    for (const report of reports) {
      const button = node('button', '', report.name);
      button.type = 'button';
      button.dataset.repository = report.id;
      button.addEventListener('click', () => {
        if (report === current) return;
        showReport(report);
        const url = new URL(location.href);
        url.searchParams.set('repo', report.id);
        history.replaceState(null, '', url);
      });
      element('repositories').append(button);
    }
    element('run-link').href = runUrl;
    for (const button of filters) button.addEventListener('click', () => {
      filter = button.dataset.filter;
      limit = pageSize;
      for (const item of filters) item.setAttribute('aria-pressed', String(item === button));
      renderList();
    });
    element('search').addEventListener('input', () => {
      limit = pageSize;
      renderList();
    });
    element('more').addEventListener('click', () => {
      limit += pageSize;
      renderList();
    });
    showReport(reports.find(report => report.id === requested) ?? reports[0]);
    element('repositories').hidden = false;
    element('report').hidden = false;
    element('load-status').hidden = true;
  } catch (error) {
    console.error(error);
    const fallback = node('a', '', '查看公开 Markdown 样例');
    fallback.href = 'https://github.com/cai-56/ava-pr-follow-up-report#运行周报';
    element('load-status').replaceChildren(document.createTextNode('暂时无法读取周报。'), fallback);
  }
}

start();
