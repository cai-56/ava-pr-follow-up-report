const element = id => document.getElementById(id);
const snapshotQuery = new URL(document.currentScript.src).search;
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

function priorityRow(pr, group) {
  const item = node('li', pr.newcomer ? 'priority-row newcomer' : 'priority-row');
  item.id = 'priority-pr-' + pr.number;
  item.tabIndex = -1;
  const body = node('div', 'priority-body');
  body.append(prLink(pr));
  if (pr.review) {
    const state = node('p', 'review-state', pr.review.status);
    if (pr.review.nextStep && !pr.review.blocker) state.append(document.createTextNode(' · ' + pr.review.nextStep));
    if (pr.review.blocker) state.append(document.createTextNode(' · ' + pr.review.blocker));
    if (pr.review.mergePending) state.append(document.createTextNode(' · 合并状态待确认'));
    body.append(state);
  }
  if (group) {
    const back = node('a', 'action-ref', group.label + ' ↑');
    back.href = '#' + group.id;
    (body.querySelector('.review-state') || body).append(back);
  } else {
    body.append(node('p', 'action', pr.action));
  }
  if (pr.review?.discussion) {
    const note = pr.review.discussion;
    const panel = node('div', 'conversation');
    panel.append(node('p', '', '普通评论摘录 · ' + discussionClock.format(new Date(note.at)) + '（北京时间） · ' + note.progress));
    const quotes = node('ul');
    for (const text of note.excerpts) quotes.append(node('li', '', text));
    panel.append(quotes);
    body.append(panel);
  } else if (pr.review?.discussionUnavailable) {
    body.append(node('p', 'small', '普通评论未核齐，请回到原帖确认。'));
  }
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

function showFocus(report, rowsByNumber) {
  const { focus } = report;
  const body = element('focus-body');
  const pr = focus && rowsByNumber.get(focus.number);
  element('focus-panel').classList.toggle('no-focus', !pr);
  element('focus-heading').textContent = pr ? '建议先看' : '暂无建议';
  element('focus-detail').textContent = pr ? '跟进建议与依据 ↓' : '查看跟进清单 ↓';
  if (!pr) {
    body.textContent = report.priorityEmpty || '候选 PR 的审阅状态尚待核实。';
    return;
  }
  const link = node('a', 'focus-link', '#' + pr.number + ' 原帖 ↗');
  link.href = pr.url;
  link.title = pr.title;
  link.setAttribute('aria-label', '打开 #' + pr.number + ' 原帖 · ' + pr.title);
  body.replaceChildren(link, node('span', 'focus-reason', focus.reason));
}

function showPriority(report, rowsByNumber) {
  const priority = report.priority.map(number => rowsByNumber.get(number));
  const references = new Map();
  const shared = report.sharedActions || [];
  element('shared-actions').replaceChildren(...shared.map(({ action, numbers }, index) => {
    const label = shared.length > 1 ? '共同建议 ' + (index + 1) : '共同建议';
    const block = node('div', 'shared-action');
    block.id = 'action-' + numbers[0];
    block.tabIndex = -1;
    block.append(node('strong', '', label + ' · ' + numbers.length + ' 条'));
    for (const number of numbers) {
      const link = node('a', 'mono', '#' + number);
      link.href = '#priority-pr-' + number;
      link.setAttribute('aria-label', '查看 #' + number + ' 的跟进依据');
      block.append(link);
      references.set(number, { label, id: block.id });
    }
    block.append(node('span', '', action));
    return block;
  }));
  element('priority').replaceChildren(...priority.map(pr => priorityRow(pr, references.get(pr.number))));
  element('priority-explainer').textContent = (report.priorityNote || '')
    + '普通评论与正式审阅分列，回复或新提交不代表问题已解决。';
  const empty = element('priority-empty');
  empty.hidden = priority.length > 0;
  empty.textContent = report.priorityEmpty || '当前没有符合条件的待跟进 PR。';
  const others = (report.priorityCandidates || []).filter(number => !report.priority.includes(number));
  const details = element('candidate-details');
  if (!details) return;
  details.open = false;
  details.hidden = !others.length;
  element('candidate-summary').textContent = '查看其余 ' + others.length + ' 条候选及审阅状态';
  element('other-candidates').replaceChildren(...others.map(number => {
    const pr = rowsByNumber.get(number);
    const item = node('li');
    const review = pr.review;
    const state = [review?.status || '审阅状态待核实', review?.blocker, review?.mergePending && '合并状态待确认'];
    item.append(prLink(pr), node('span', 'small', state.filter(Boolean).join(' · ')));
    return item;
  }));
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
  element('highlights-link')?.toggleAttribute('hidden', section.hidden);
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

function showWeeklyBrief(report) {
  const section = element('weekly-brief');
  if (!section) return;
  const info = report.weeklyBrief;
  section.hidden = !info;
  if (!info) return;
  const groups = info.groups.filter(group => group.items.length);
  element('brief-text').textContent = info.text;
  element('change-rule').textContent = groups.length ? info.mergeRule : '';
  element('change-categories').replaceChildren(...groups.map(group => {
    const row = node('li', 'change-row');
    const [example, ...more] = group.items;
    const count = node('span', 'change-tag ' + group.key, group.label + ' ' + group.items.length);
    const link = prLink(example);
    link.title = example.title + ' · 分类依据为' + example.basis;
    if (!more.length) {
      row.append(count, link);
      return row;
    }
    const details = node('details', 'change-details');
    const summary = node('summary');
    summary.append(count);
    summary.setAttribute('aria-label', '查看' + group.label + '的全部 ' + group.items.length + ' 条合入 PR');
    const list = node('ul', 'change-list');
    list.tabIndex = 0;
    list.setAttribute('aria-label', group.label + '合入明细');
    details.addEventListener('toggle', () => {
      if (!details.open || list.childElementCount) return;
      for (const pr of group.items) {
        const item = node('li');
        item.append(prLink(pr), node('span', 'small', ' · ' + pr.basis));
        list.append(item);
      }
    });
    details.append(summary, list);
    row.append(details, link);
    return row;
  }));
  element('all-issues').href = report.activityLinks.issues;
  element('all-issues').hidden = !info.issues.length;
  element('issue-picks').replaceChildren(...info.issues.map(issue => {
    const row = node('li');
    row.append(prLink(issue), node('span', 'small', issue.state
      + (issue.comments ? ' · ' + issue.comments + ' 条评论' : '')));
    return row;
  }));
  element('issue-rule').textContent = info.issues.length ? info.issueRule : '本周没有新增 Issue。';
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

const bjClock = new Intl.DateTimeFormat('zh-CN', {
  timeZone: 'Asia/Shanghai', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});
const discussionClock = new Intl.DateTimeFormat('zh-CN', {
  timeZone: 'Asia/Shanghai', dateStyle: 'short', timeStyle: 'short', hourCycle: 'h23',
});

function selectOutcome(key, updateUrl = true) {
  const data = current.outcomes;
  const group = data && [...data.groups, data.earlier].find(g => g.key === key && g.items.length);
  for (const button of document.querySelectorAll('[data-outcome]')) {
    button.setAttribute('aria-expanded', String(button.dataset.outcome === group?.key));
  }
  element('outcome-detail').hidden = !group;
  const list = element('outcome-list');
  list.replaceChildren();
  if (group) {
    element('outcome-title').textContent = group.label + ' · ' + group.items.length + ' 条 PR';
    const verb = ({ open: '创建', closed: '关闭', unverified: '创建' })[key] || '合入';
    const note = key === 'open' ? '开放含草稿，可能已有评审。' : '';
    element('outcome-caption').textContent = note + '时间为' + verb + '时间（北京时间）。';
    for (const pr of group.items) {
      const line = node('li', 'complete-row');
      const time = node('time', 'age mono', bjClock.format(new Date(pr.time)));
      time.dateTime = pr.time;
      time.title = pr.time;
      line.append(prLink(pr), time);
      list.append(line);
    }
    list.scrollTop = 0;
  }
  if (updateUrl) {
    const url = new URL(location.href);
    url.searchParams.set('repo', current.id);
    if (group) url.searchParams.set('outcome', key);
    else url.searchParams.delete('outcome');
    url.hash = 'outcomes';
    history.replaceState(null, '', url);
    if (group && element('outcome-title').getBoundingClientRect().top > innerHeight - 160) {
      element('outcome-detail').scrollIntoView({ block: 'nearest' });
    }
  }
}

function showDigest(report, initialOutcome) {
  const { outcomes, coverage, weeklyMerged } = report;
  element('coverage').hidden = !coverage;
  element('coverage').textContent = coverage || '';
  element('merged-metric').hidden = !weeklyMerged;
  element('metric-merged').textContent = numberFormat.format(weeklyMerged?.count ?? 0);
  element('outcomes').hidden = !outcomes;
  if (!outcomes) return;
  element('outcome-heading').textContent = outcomes.opened
    ? '本周新开的 ' + numberFormat.format(outcomes.opened) + ' 条 PR 去了哪里？' : '本周 PR 动态';
  element('merge-explainer').textContent = outcomes.mergeText + (outcomes.opened ? '' : '本周没有新开的 PR。');
  element('outcome-warning').hidden = !outcomes.groups.some(g => g.key === 'unverified');
  const bar = element('outcome-bar');
  const choices = element('outcome-choices');
  const earlier = element('earlier-choice');
  bar.replaceChildren();
  choices.replaceChildren();
  earlier.replaceChildren();
  bar.hidden = outcomes.opened === 0;
  element('outcome-panel').querySelector('.outcome-meta span').hidden = !outcomes.opened;
  for (const group of [...outcomes.groups, outcomes.earlier]) {
    const count = group.items.length;
    const previous = group.key === 'earlier';
    if (previous && !count) continue;
    const button = node('button', 'choice tone-' + group.key);
    button.type = 'button';
    button.dataset.outcome = group.key;
    button.disabled = !count;
    button.setAttribute('aria-controls', 'outcome-detail');
    button.addEventListener('click', () =>
      selectOutcome(button.getAttribute('aria-expanded') === 'true' ? null : group.key));
    if (previous) {
      button.textContent = '查看往周提交的 ' + count + ' 条';
      earlier.append(button);
    } else {
      if (count) {
        const part = node('span', 'tone-' + group.key);
        part.style.flexGrow = count;
        bar.append(part);
      }
      button.append(node('span', '', group.label), node('strong', 'mono', numberFormat.format(count)));
      choices.append(button);
    }
  }
  selectOutcome(initialOutcome, false);
}

function showReport(report, initialOutcome) {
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
  showFocus(report, rowsByNumber);
  showWeeklyBrief(report);
  showDigest(report, initialOutcome);
  showPriority(report, rowsByNumber);
  showWeeklyHighlights(report.highlights);
  showWeeklyMerges(report);
  renderList();
}

async function start() {
  try {
    const response = await fetch('reports.json' + snapshotQuery, { signal: AbortSignal.timeout(15000) });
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
        url.searchParams.delete('outcome');
        url.hash = '';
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
    element('collapse-outcome').addEventListener('click', () => {
      const active = document.querySelector('[data-outcome][aria-expanded="true"]');
      selectOutcome(null);
      active?.focus();
    });
    showReport(reports.find(report => report.id === requested) ?? reports[0], new URLSearchParams(location.search).get('outcome'));
    element('repositories').hidden = false;
    element('report').hidden = false;
    element('static-summary').hidden = true;
    const anchor = element(location.hash.slice(1));
    if (anchor && !anchor.hidden) anchor.scrollIntoView();
  } catch (error) {
    console.error(error);
    element('load-status').textContent = '交互筛选暂不可用。上方摘要和原始周报仍可阅读。';
  }
}

start();
