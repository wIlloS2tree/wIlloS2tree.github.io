/** Page controller. This file connects URLs, data, and the existing HTML views. */
import { SITE_ROOT, CATEGORY_NAMES, articleURL, loadIndex, loadMarkdown, searchPosts, renderMarkdown, safeSourceURL } from './posts.js';
import { $, categoryLabel, dateLabel, initUI, buildArchive, selectMenu, setMenu, typesetMath } from './ui.js';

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
  if (state.month) return state.month.slice(0, 4) + '년 ' + Number(state.month.slice(5)) + '월 기록';
  if (state.year) return state.year + '년 기록';
  return '전체 기록';
}

function showView(id) {
  ['archive', 'about', 'post-view', 'error-view'].forEach(view => { $('#' + view).hidden = view !== id; });
}

function showError(error) {
  showView('error-view');
  $('#error-message').textContent = error.message;
  $('#entries').setAttribute('aria-busy', 'false');
  document.title = '불러오기 오류 · Reading Journal';
}

function sourceLabel(post) {
  return post.source || post.source_name || (/^(데모|DEMO)/.test(post.title) ? '데모 학습 기록' : '');
}

function createCard(post) {
  const card = $('#card-template').content.firstElementChild.cloneNode(true);
  card.href = articleURL(post.id);
  card.querySelector('.category-pill').textContent = categoryLabel(post.category);
  card.querySelector('h2').textContent = post.title;
  card.querySelector('.excerpt').textContent = post.excerpt;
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
    $('#status').textContent = '본문을 검색하고 있습니다.';
    matches = await searchPosts(matches, state.query);
  }
  if (requestId !== renderId) return;
  matches.sort((a, b) => state.sort === 'asc' ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date));
  $('#entries').replaceChildren(...matches.map(createCard));
  $('#entries').setAttribute('aria-busy', 'false');
  $('#count').textContent = '총 ' + matches.length + '개의 읽기 기록';
  $('#status').textContent = '검색 결과 ' + matches.length + '편';
  $('#empty').hidden = matches.length !== 0;
  const filtered = !!(state.category || state.year || state.month || state.query.trim());
  $('#empty-title').textContent = filtered ? '검색 결과가 없습니다' : '아직 기록이 없습니다';
  $('#empty-text').textContent = filtered ? '검색어나 선택한 분야, 기간을 확인해 주세요.' : '첫 읽기 기록을 기다리고 있습니다.';
}


function mountFedStudy(root) {
  const model = root.querySelector('.fed-rate-model');
  if (model) {
    const heading = document.createElement('strong'); heading.textContent = 'Interactive Model — Interest Rate Control';
    const graph = document.createElement('div'); graph.className = 'fed-rate-graph';
    const marker = document.createElement('span'); marker.className = 'fed-rate-marker';
    for (const [label, rate] of [['Repo — 4.25%',4.25],['IORB — 4.15%',4.15],['Reverse Repo — 4.00%',4]]) {
      const line = document.createElement('div'); line.className = 'fed-rate-line'; line.style.top = ((4.45-rate)/0.65*100)+'%'; line.textContent = label; graph.append(line);
    }
    graph.append(marker);
    const label = document.createElement('label'); label.textContent = 'Hypothetical market rate ';
    const value = document.createElement('output'); label.append(value);
    const slider = document.createElement('input'); slider.type='range'; slider.min='3.8'; slider.max='4.45'; slider.step='0.01'; slider.value='4.10'; slider.setAttribute('aria-label','Hypothetical market rate');
    const explanation = document.createElement('p');
    const update = () => { const rate=Number(slider.value); value.textContent=rate.toFixed(2)+'%'; marker.style.top=((4.45-rate)/0.65*100)+'%'; marker.textContent=rate.toFixed(2)+'%'; explanation.textContent=rate>4.25?'Downward pressure: eligible borrowers may prefer Fed repo funding.':rate<4?'Upward pressure: eligible cash investors may prefer Fed reverse repo.':'Within the target range.'; };
    slider.addEventListener('input',update); model.append(heading,graph,label,slider,explanation); update();
  }
  // Safari supports HLS natively. Other browsers retain the original-source link.
  const video = root.querySelector('video.fed-video');
  if (video && !video.canPlayType('application/vnd.apple.mpegurl')) {
    const note=document.createElement('p'); note.className='journal-photo-credit'; note.textContent='HLS playback requires a compatible browser (such as Safari). Use the original video source link if playback is unavailable.'; video.after(note);
  }
}

async function renderPost(post, requestId) {
  showView('post-view');
  document.title = post.title + ' · Reading Journal';
  $('#post-title').textContent = post.title;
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
    link.rel = 'noopener noreferrer'; link.textContent = '원문 읽기'; $('#post-meta').append(link);
  }
  window.MathJax?.typesetClear?.([$('#post-body')]);
  $('#post-body').textContent = '본문을 불러오는 중입니다.';
  const body = await loadMarkdown(post);
  if (requestId !== renderId) return;
  // All article HTML is sanitized in renderMarkdown; metadata above uses textContent.
  $('#post-body').replaceChildren(renderMarkdown(body));
  if (post.id === 'federal-reserve-monetary-policy') mountFedStudy($('#post-body'));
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
    if (requestId === renderId) $('#status').textContent = error.message + ' 수식 원문은 계속 읽을 수 있습니다.';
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
      if (!post) throw new Error('요청하신 게시물을 찾을 수 없습니다.');
      await renderPost(post, requestId);
    } else if (state.about) {
      showView('about'); document.title = '소개 · Reading Journal';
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
