import { mountGraphStudy } from './graph-study.js';
/** Page controller. This file connects URLs, data, and the existing HTML views. */
import { SITE_ROOT, CATEGORY_NAMES, articleURL, loadIndex, loadMarkdown, searchPosts, renderMarkdown, safeSourceURL } from './posts.js?v=4';
import { $, categoryLabel, dateLabel, initUI, buildArchive, selectMenu, setMenu, typesetMath } from './ui.js?v=4';
import { localizedPost } from './posts.js?v=4';
import { getLanguage, setLanguage, translateStatic, t } from './i18n.js?v=5';
import { localizeFed } from './fed-i18n.js';

let posts = [];
let renderId = 0; // Prevent a slow search or article request from replacing a newer screen.
let lastListURL = new URL(SITE_ROOT);

function readState() {
  const params = new URLSearchParams(location.search);
  return {
    post: params.get('post') || '',
    about: location.hash === '#about' && !params.has('post'),
    category: Object.hasOwn(CATEGORY_NAMES, params.get('category')) ? params.get('category') : '',
    year: /^\d{4}$/.test(params.get('year') || '') ? params.get('year') : '',
    month: /^\d{4}-(0[1-9]|1[0-2])$/.test(params.get('month') || '') ? params.get('month') : '',
    query: params.get('q') || '',
    sort: params.get('sort') === 'asc' ? 'asc' : 'desc',
  };
}

function listTitle(state) {
  if (state.category) return categoryLabel(state.category);
  if (state.month) return t('month')(state.month);
  if (state.year) return t('year')(state.year);
  return t('all');
}

function showView(id) {
  ['archive', 'about', 'post-view', 'error-view'].forEach(view => { $('#' + view).hidden = view !== id; });
}

function showError(error) {
  showView('error-view');
  $('#error-message').textContent = error.message;
  $('#entries').setAttribute('aria-busy', 'false');
  document.title = t('error') + ' · Reading Journal';
}

function sourceLabel(post) {
  return post.source || post.source_name || (/^(데모|DEMO)/.test(post.title) ? t('demo') : '');
}

function createCard(post) {
  const card = $('#card-template').content.firstElementChild.cloneNode(true);
  card.href = articleURL(post.id);
  card.querySelector('.category-pill').textContent = categoryLabel(post.category);
  card.querySelector('h2').textContent = localizedPost(post).title;
  card.querySelector('.excerpt').textContent = localizedPost(post).excerpt;
  const source = sourceLabel(post);
  card.querySelector('.card-source').textContent = source;
  card.querySelector('.source-separator').hidden = !source;
  const time = card.querySelector('time'); time.dateTime = post.date; time.textContent = dateLabel(post.date);
  return card;
}

async function renderList(state, requestId) {
  showView('archive');
  lastListURL = new URL(location.href);
  $('#page-title').textContent = listTitle(state);
  $('#breadcrumb-current').textContent = listTitle(state);
  document.title = listTitle(state) + ' · Reading Journal';
  $('#search').value = state.query; $('#sort').value = state.sort;
  let matches = posts.filter(post => (!state.category || post.category === state.category) &&
    (!state.year || post.date.startsWith(state.year)) && (!state.month || post.date.startsWith(state.month)));
  $('#entries').setAttribute('aria-busy', 'true');
  if (state.query.trim()) {
    $('#status').textContent = t('searching');
    matches = await searchPosts(matches, state.query);
  }
  if (requestId !== renderId) return;
  matches.sort((a, b) => state.sort === 'asc' ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date));
  $('#entries').replaceChildren(...matches.map(createCard));
  $('#entries').setAttribute('aria-busy', 'false');
  $('#count').textContent = t('count')(matches.length);
  $('#status').textContent = t('results')(matches.length);
  $('#empty').hidden = matches.length !== 0;
  const filtered = !!(state.category || state.year || state.month || state.query.trim());
  $('#empty-title').textContent = filtered ? t('noResults') : t('empty');
  $('#empty-text').textContent = filtered ? t('noResultsText') : t('emptyText');
}



function mountFedStudy(root) {
  const replaceFigure = (suffix, html) => {
    const img = root.querySelector('img[src$="'+suffix+'"]');
    if (!img) return;
    const figure = document.createElement('div'); figure.className='fed-native-figure'; figure.innerHTML=html;
    const parent=img.parentElement;
    if(parent.tagName==='P' && parent.childElementCount===1 && !parent.textContent.trim()) parent.replaceWith(figure); else img.replaceWith(figure);
  };
  replaceFigure('fed-target-range.svg', "<strong class=\"fed-chart-title\">Federal Funds Rate Target Range</strong><svg class=\"fed-svg\" viewBox=\"0 0 340 175\" role=\"img\" aria-label=\"Federal funds target range increases by 25 basis points\"><g fill=\"currentColor\" font-size=\"10\" text-anchor=\"end\"><line x1=\"46\" y1=\"135\" x2=\"322\" y2=\"135\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"39\" y=\"139\">3.50%</text><line x1=\"46\" y1=\"107\" x2=\"322\" y2=\"107\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"39\" y=\"111\">3.75%</text><line x1=\"46\" y1=\"79\" x2=\"322\" y2=\"79\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"39\" y=\"83\">4.00%</text><line x1=\"46\" y1=\"51\" x2=\"322\" y2=\"51\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"39\" y=\"55\">4.25%</text><line x1=\"46\" y1=\"23\" x2=\"322\" y2=\"23\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"39\" y=\"27\">4.50%</text></g><rect x=\"47\" y=\"79\" width=\"128\" height=\"28\" fill=\"#64748b\" fill-opacity=\".18\"/><rect x=\"175\" y=\"51\" width=\"146\" height=\"28\" fill=\"#4879b9\" fill-opacity=\".22\"/><path d=\"M47 79 H175 V51 H321 M47 107 H175 V79 H321\" fill=\"none\" stroke=\"#4879b9\" stroke-width=\"1.5\"/><line x1=\"175\" y1=\"22\" x2=\"175\" y2=\"135\" stroke=\"currentColor\" stroke-opacity=\".4\" stroke-dasharray=\"4 3\"/><g fill=\"currentColor\" text-anchor=\"middle\" font-size=\"11\"><text x=\"111\" y=\"96\">3.75–4.00%</text><text x=\"249\" y=\"68\">4.00–4.25%</text><text x=\"111\" y=\"154\">Previous range</text><text x=\"249\" y=\"154\">New range</text><text x=\"175\" y=\"13\">+25 bps</text></g></svg>");
  replaceFigure('fed-repo.svg', "<div class=\"fed-card fed-repo-card\"><div class=\"fed-row\"><strong>Repurchase Agreement (Repo)</strong><strong>4.25%</strong></div><svg class=\"fed-svg\" viewBox=\"0 0 320 120\" role=\"img\" aria-label=\"Cash from Fed, securities to Fed\"><rect x=\"4\" y=\"25\" width=\"85\" height=\"65\" rx=\"5\" fill=\"currentColor\" fill-opacity=\".04\" stroke=\"currentColor\" stroke-opacity=\".3\"/><rect x=\"231\" y=\"25\" width=\"85\" height=\"65\" rx=\"5\" fill=\"currentColor\" fill-opacity=\".04\" stroke=\"currentColor\" stroke-opacity=\".3\"/><g fill=\"currentColor\" text-anchor=\"middle\" font-size=\"11\"><text x=\"46\" y=\"61\">Fed</text><text x=\"273\" y=\"54\">Financial</text><text x=\"273\" y=\"68\">Institution</text></g><path d=\"M96 40 H224 L216 34 M224 40 L216 46\" stroke=\"#269780\" stroke-width=\"2\" fill=\"none\"/><text x=\"160\" y=\"29\" text-anchor=\"middle\" fill=\"#269780\" font-size=\"11\">Cash</text><path d=\"M224 77 H96 L104 71 M96 77 L104 83\" stroke=\"#4879b9\" stroke-width=\"2\" fill=\"none\"/><text x=\"160\" y=\"96\" text-anchor=\"middle\" fill=\"#4879b9\" font-size=\"11\">Securities</text></svg><div class=\"fed-center fed-green\">Liquidity Injection</div></div><div class=\"fed-card fed-repo-card\"><div class=\"fed-row\"><strong>Reverse Repurchase Agreement</strong><strong>4.00%</strong></div><svg class=\"fed-svg\" viewBox=\"0 0 320 120\" role=\"img\" aria-label=\"Cash to Fed, securities from Fed\"><rect x=\"4\" y=\"25\" width=\"85\" height=\"65\" rx=\"5\" fill=\"currentColor\" fill-opacity=\".04\" stroke=\"currentColor\" stroke-opacity=\".3\"/><rect x=\"231\" y=\"25\" width=\"85\" height=\"65\" rx=\"5\" fill=\"currentColor\" fill-opacity=\".04\" stroke=\"currentColor\" stroke-opacity=\".3\"/><g fill=\"currentColor\" text-anchor=\"middle\" font-size=\"11\"><text x=\"46\" y=\"61\">Fed</text><text x=\"273\" y=\"54\">Financial</text><text x=\"273\" y=\"68\">Institution</text></g><path d=\"M224 40 H96 L104 34 M96 40 L104 46\" stroke=\"#269780\" stroke-width=\"2\" fill=\"none\"/><text x=\"160\" y=\"29\" text-anchor=\"middle\" fill=\"#269780\" font-size=\"11\">Cash</text><path d=\"M96 77 H224 L216 71 M224 77 L216 83\" stroke=\"#4879b9\" stroke-width=\"2\" fill=\"none\"/><text x=\"160\" y=\"96\" text-anchor=\"middle\" fill=\"#4879b9\" font-size=\"11\">Securities</text></svg><div class=\"fed-center fed-blue\">Liquidity Absorption</div></div>");
  const cards=root.querySelectorAll('.fed-rollover .fed-card');
  for(const i of [0,2]) if(cards[i]) cards[i].insertAdjacentHTML('afterbegin',"<svg class=\"fed-doc-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" aria-hidden=\"true\"><path d=\"M6 3h9l5 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z\"/><path d=\"M8 10h8M8 14h6\"/></svg>");
  const model=root.querySelector('.fed-rate-model');
  if(model){
    model.innerHTML="<div class=\"fed-model-caption\">Interactive Model — Interest Rate Control</div><svg class=\"fed-svg\" viewBox=\"0 0 320 245\" role=\"img\" aria-label=\"Interactive interest rate corridor\"><rect x=\"48\" y=\"76\" width=\"224\" height=\"80\" fill=\"#4879b9\" fill-opacity=\".08\"/><line x1=\"48\" x2=\"272\" y1=\"76\" y2=\"76\" stroke=\"#269780\" stroke-width=\"2\"/><text x=\"48\" y=\"62\" fill=\"#269780\" font-size=\"12\" font-weight=\"bold\">Repo — 4.25%</text><text x=\"272\" y=\"62\" fill=\"#269780\" font-size=\"10\" text-anchor=\"end\">Upper bound*</text><line x1=\"48\" x2=\"272\" y1=\"108\" y2=\"108\" stroke=\"#8975b5\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/><text x=\"54\" y=\"101\" fill=\"#8975b5\" font-size=\"10\">IORB 4.15%</text><line x1=\"48\" x2=\"272\" y1=\"156\" y2=\"156\" stroke=\"#4879b9\" stroke-width=\"2\"/><text x=\"48\" y=\"175\" fill=\"#4879b9\" font-size=\"12\" font-weight=\"bold\">Reverse Repo — 4.00%</text><text x=\"272\" y=\"175\" fill=\"#4879b9\" font-size=\"10\" text-anchor=\"end\">Lower bound*</text><circle class=\"fed-dot\" cx=\"228\" cy=\"124\" r=\"6\" fill=\"#64748B\"/><text class=\"fed-dot-label\" x=\"239\" y=\"128\" font-size=\"11\" fill=\"currentColor\" font-weight=\"bold\">4.10%</text></svg><div class=\"fed-slider-label\"><span>Hypothetical Market Rate</span><output>4.10%</output></div><input type=\"range\" min=\"3.8\" max=\"4.45\" step=\"0.01\" value=\"4.10\" aria-label=\"Hypothetical Market Rate\"><div class=\"fed-slider-marks\"><span>3.80%</span><span>4.10%</span><span>4.45%</span></div><hr><strong class=\"fed-status\"></strong><p class=\"fed-explanation\"></p>";
    const slider=model.querySelector('input'), dot=model.querySelector('.fed-dot'), dotLabel=model.querySelector('.fed-dot-label'), output=model.querySelector('output');
    const update=()=>{const rate=Number(slider.value), y=156-(rate-4)*320;dot.setAttribute('cy',y);dotLabel.setAttribute('y',y+4);dotLabel.textContent=output.textContent=rate.toFixed(2)+'%';const ko=getLanguage()==='ko';model.querySelector('.fed-status').textContent=rate>4.25?(ko?'하방 압력':'Downward Pressure'):rate<4?(ko?'상방 압력':'Upward Pressure'):(ko?'목표 범위 내':'Within Target Range');model.querySelector('.fed-explanation').textContent=rate>4.25?(ko?'적격 차입자는 비용이 더 높은 시장 자금 조달보다 연준의 레포 제도를 선호할 수 있습니다.':"Eligible borrowers may prefer the Fed's repo facility to more expensive market funding."):rate<4?(ko?'적격 현금 투자자는 수익률이 더 낮은 시장 대안보다 연준의 역레포 제도를 선호할 수 있습니다.':"Eligible cash investors may prefer the Fed's reverse repo facility to lower-yielding market alternatives."):(ko?'가상 시장금리가 FOMC의 목표 범위 안에 있습니다.':"The hypothetical market rate is within the FOMC's target range.");};
    slider.addEventListener('input',update);update();
  }
  const press=root.querySelector('.fed-press-player');
  if(press){
    const frame=document.createElement('iframe');
    frame.src='https://www.youtube-nocookie.com/embed/WAB874uMY0o';
    frame.title='Federal Reserve press conference';
    frame.loading='lazy';
    frame.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    frame.allowFullscreen=true;
    frame.referrerPolicy='strict-origin-when-cross-origin';
    press.append(frame);
  }
  const video=root.querySelector('video.fed-video');
  if(video){video.defaultMuted=true;video.muted=true;video.autoplay=true;video.playsInline=true;video.play().catch(()=>{});}
  if(video && !video.canPlayType('application/vnd.apple.mpegurl')){const note=document.createElement('p');note.className='journal-photo-credit';note.textContent='HLS playback requires a compatible browser (such as Safari). Use the original video source link if playback is unavailable.';video.after(note);}
}

async function renderPost(post, requestId) {
  showView('post-view');
  document.title = localizedPost(post).title + ' · Reading Journal';
  $('#post-title').textContent = localizedPost(post).title;
  $('#back-to-list').href = lastListURL;
  const time = document.createElement('time'); time.dateTime = post.date; time.textContent = dateLabel(post.date);
  const category = document.createElement('span'); category.textContent = categoryLabel(post.category);
  $('#post-meta').replaceChildren(time, category);
  if (sourceLabel(post)) {
    const source = document.createElement('span'); source.textContent = sourceLabel(post); $('#post-meta').append(source);
  }
  const sourceURL = safeSourceURL(post.source_url);
  if (sourceURL) {
    const link = document.createElement('a'); link.className = 'source-link'; link.href = sourceURL;
    link.rel = 'noopener noreferrer'; link.textContent = t('source'); $('#post-meta').append(link);
  }
  window.MathJax?.typesetClear?.([$('#post-body')]);
  $('#post-body').textContent = t('bodyLoading');
  const body = await loadMarkdown(post);
  if (requestId !== renderId) return;
  // All article HTML is sanitized in renderMarkdown; metadata above uses textContent.
  $('#post-body').replaceChildren(renderMarkdown(body));
  if (post.id === 'federal-reserve-monetary-policy') { mountFedStudy($('#post-body')); localizeFed($('#post-body'), getLanguage()); }
  if (post.id === 'on-containment-relations-in-directed-graphs') mountGraphStudy($('#post-body'), getLanguage());
  $('#post-body').querySelectorAll('a[target="_blank"]').forEach(link => { link.rel = 'noopener noreferrer'; });
  // Recreate familiar heading anchors without another Markdown plugin.
  const ids = new Set();
  $('#post-body').querySelectorAll('h1, h2, h3, h4, h5, h6').forEach(heading => {
    const base = heading.textContent.toLowerCase().trim().replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/\s+/g, '-') || 'section';
    let id = base, number = 2;
    while (ids.has(id) || document.getElementById(id)) id = base + '-' + number++;
    ids.add(id); heading.id = id;
  });
  try {
    await typesetMath($('#post-body'), () => requestId === renderId);
  } catch (error) {
    if (requestId === renderId) $('#status').textContent = error.message + ' ' + t('mathFallback');
  }
  if (requestId === renderId && location.hash) {
    try { document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView(); } catch {}
  }
}

async function renderRoute() {
  const requestId = ++renderId;
  const state = readState();
  const post = posts.find(item => item.id === state.post);
  selectMenu(state, post);
  try {
    if (state.post) {
      if (!post) throw new Error(t('missing'));
      await renderPost(post, requestId);
    } else if (state.about) {
      showView('about'); document.title = t('about') + ' · Reading Journal';
    } else {
      await renderList(state, requestId);
      if (new URLSearchParams(location.search).get('search') === '1') $('#search').focus();
    }
  } catch (error) {
    if (requestId === renderId) showError(error);
  }
}

function navigate(url, replace = false, focus = true) {
  history[replace ? 'replaceState' : 'pushState'](null, '', url);
  setMenu(false);
  if (focus) { $('#main').focus(); window.scrollTo(0, 0); }
  void renderRoute();
}

function bindNavigation() {
  // Use real href links so opening a menu or card in a new tab still works.
  document.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!link.matches('#sidebar a, .card, [data-home], #search-focus')) return;
    event.preventDefault();
    if (link.id === 'search-focus') {
      const url = new URL(location.href);
      url.searchParams.delete('post'); url.hash = ''; url.searchParams.set('search', '1');
      navigate(url, false, false); $('#search').focus();
    } else navigate(new URL(link.href));
  });
  $('#search').addEventListener('input', () => {
    const url = new URL(location.href);
    if ($('#search').value) url.searchParams.set('q', $('#search').value); else url.searchParams.delete('q');
    navigate(url, true, false);
  });
  $('#sort').addEventListener('change', () => {
    const url = new URL(location.href);
    if ($('#sort').value === 'asc') url.searchParams.set('sort', 'asc'); else url.searchParams.delete('sort');
    navigate(url, true, false);
  });
  window.addEventListener('popstate', () => { void renderRoute(); });
  window.addEventListener('hashchange', () => { void renderRoute(); });
}

async function start() {
  initUI();
  translateStatic();
  $('#language-toggle').addEventListener('click', () => {
    setLanguage(getLanguage() === 'ko' ? 'en' : 'ko');
    translateStatic();
    $('#status').textContent = '';
    document.dispatchEvent(new Event('journal-language-change'));
    buildArchive(posts);
    setMenu(false);
    void renderRoute();
  });
  document.querySelectorAll('[data-home]').forEach(link => { link.href = SITE_ROOT; });
  $('#sidebar').querySelectorAll('a').forEach(link => { link.href = new URL(link.getAttribute('href'), SITE_ROOT); });
  $('#search-focus').href = new URL('?search=1', SITE_ROOT);
  try {
    posts = await loadIndex();
    buildArchive(posts); bindNavigation();
    await renderRoute();
  } catch (error) { showError(error); }
}

void start();
