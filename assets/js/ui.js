/** Shared interface behavior: theme, sidebar, archive menus, and mathematics. */
import { CATEGORY_NAMES, SITE_ROOT } from './posts.js?v=4';
import { getLanguage, t } from './i18n.js?v=4';

export const $ = selector => document.querySelector(selector);
export const categoryLabel = category => ({'Economics & Finance':t('economy'),Society:t('society'),'Mathematics & Technology':t('math')})[category] || category;
export const dateLabel = date => t('date')(date);

export function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.classList.add('icon');
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS(svg.namespaceURI, 'use');
  use.setAttribute('href', '#icon-' + name);
  svg.append(use);
  return svg;
}

export function initUI() {
  document.documentElement.classList.add('js');
  try {
    document.documentElement.dataset.theme = localStorage.getItem('reading-journal-theme') === 'dark' ? 'dark' : 'light';
  } catch { /* Private browser modes may disable localStorage. */ }
  const themeButton = $('#theme-toggle');
  function themeLabel() {
    const dark = document.documentElement.dataset.theme === 'dark';
    themeButton.setAttribute('aria-label', dark ? t('themeLight') : t('themeDark'));
    themeButton.setAttribute('aria-pressed', String(dark));
  }
  themeLabel();
  themeButton.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('reading-journal-theme', theme); } catch {}
    themeLabel();
  });
  document.addEventListener('journal-language-change', themeLabel);

  const toggle = $('#menu-toggle');
  toggle.addEventListener('click', () => setMenu(!document.body.classList.contains('sidebar-open'), true));
  $('#menu-scrim').addEventListener('click', () => setMenu(false, true));
  document.addEventListener('keydown', event => {
    if (!document.body.classList.contains('sidebar-open')) return;
    if (event.key === 'Escape') { setMenu(false, true); return; }
    if (event.key === 'Tab') {
      const targets = [toggle, ...$('#sidebar').querySelectorAll('a, summary')].filter(element => element.getClientRects().length);
      const first = targets[0], last = targets[targets.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  window.matchMedia('(max-width: 800px)').addEventListener('change', () => setMenu(false));
}

export function setMenu(open, restoreFocus = false) {
  document.body.classList.toggle('sidebar-open', open);
  $('#menu-toggle').setAttribute('aria-expanded', String(open));
  $('#menu-toggle').setAttribute('aria-label', open ? t('menuClose') : t('menuOpen'));
  $('#menu-scrim').hidden = !open;
  if (open) $('#sidebar a').focus();
  else if (restoreFocus) $('#menu-toggle').focus();
}

export function buildArchive(posts) {
  $('#total-count').textContent = posts.length;
  const years = [...new Set(posts.map(post => post.date.slice(0, 4)))].sort().reverse();
  const fragment = document.createDocumentFragment();
  for (const year of years) {
    const yearPosts = posts.filter(post => post.date.startsWith(year));
    const details = document.createElement('details');
    details.className = 'archive-year'; details.open = true;
    const summary = document.createElement('summary');
    const label = document.createElement('span'); label.textContent = t('yearLabel')(year);
    const count = document.createElement('span'); count.className = 'nav-count'; count.textContent = yearPosts.length;
    summary.append(icon('chevron'), icon('calendar'), label, count);
    const months = document.createElement('div'); months.className = 'months';
    months.append(archiveLink(t('wholeYear'), 'year', year));
    for (const month of [...new Set(yearPosts.map(post => post.date.slice(0, 7)))].sort().reverse()) {
      const link = archiveLink(t('monthLabel')(month), 'month', month);
      const total = document.createElement('span'); total.className = 'nav-count';
      total.textContent = yearPosts.filter(post => post.date.startsWith(month)).length;
      link.append(total); months.append(link);
    }
    details.append(summary, months); fragment.append(details);
  }
  $('#archive-years').replaceChildren(fragment);
}

function archiveLink(label, kind, value) {
  const link = document.createElement('a'); link.className = 'nav-item';
  link.dataset[kind] = value; link.textContent = label;
  const url = new URL(SITE_ROOT); url.searchParams.set(kind, value); link.href = url;
  return link;
}

export function selectMenu(state, currentPost) {
  $('#sidebar').querySelectorAll('.nav-item').forEach(link => {
    let active = false;
    if (state.about) active = link.dataset.view === 'about';
    else if (currentPost) active = link.dataset.category === currentPost.category;
    else if (state.category) active = link.dataset.category === state.category;
    else if (state.month) active = link.dataset.month === state.month;
    else if (state.year) active = link.dataset.year === state.year;
    else active = link.dataset.view === 'all';
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
    if (active && link.closest('details')) link.closest('details').open = true;
  });
}

let mathReady;
export async function typesetMath(element, isCurrent = () => true) {
  if (!element.querySelector('.math-block, .math-inline')) return;
  if (!mathReady) {
    // MathJax remains the existing, optional CDN dependency. Markdown itself is local.
    window.MathJax = {
      loader: { load: ['ui/safe'] },
      tex: { inlineMath: [['\\(', '\\)']], displayMath: [['\\[', '\\]']] },
      options: { safeOptions: { allow: { URLs: 'safe', classes: 'none', cssIDs: 'none', styles: 'none' }, safeProtocols: { http: true, https: true, javascript: false, data: false, file: false } } },
      startup: { typeset: false },
    };
    mathReady = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-mml-chtml.js';
      script.onload = () => window.MathJax.startup.promise.then(resolve, reject);
      script.onerror = () => reject(new Error(t('mathError')));
      document.head.append(script);
    });
  }
  await mathReady;
  if (isCurrent()) await window.MathJax.typesetPromise([element]);
}
