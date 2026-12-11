(() => {
  'use strict';
  const $ = (selector) => document.querySelector(selector);
  const root = document.documentElement;
  root.classList.add('js');
  const themeButton = $('#theme-toggle');
  function themeLabel() {
    const dark = root.dataset.theme === 'dark';
    themeButton.setAttribute('aria-label', dark ? '라이트 모드로 전환' : '다크 모드로 전환');
    themeButton.setAttribute('aria-pressed', String(dark));
  }
  themeLabel();
  themeButton.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('reading-journal-theme', root.dataset.theme); } catch (e) {}
    themeLabel();
  });
  const toggle = $('#menu-toggle'), sidebar = $('#sidebar'), scrim = $('#menu-scrim');
  function menu(open, restoreFocus = false) {
    document.body.classList.toggle('sidebar-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '탐색 메뉴 닫기' : '탐색 메뉴 열기');
    scrim.hidden = !open;
    if (open) sidebar.querySelector('a').focus();
    else if (restoreFocus) toggle.focus();
  }
  toggle.addEventListener('click', () => menu(!document.body.classList.contains('sidebar-open'), true));
  scrim.addEventListener('click', () => menu(false, true));
  document.addEventListener('keydown', (event) => {
    if (!document.body.classList.contains('sidebar-open')) return;
    if (event.key === 'Escape') { menu(false, true); return; }
    if (event.key === 'Tab') {
      const targets = [toggle, ...sidebar.querySelectorAll('a, summary')].filter(el => el.getClientRects().length);
      const first = targets[0], last = targets[targets.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  const mobile = window.matchMedia('(max-width: 800px)');
  mobile.addEventListener('change', () => menu(false));
  sidebar.addEventListener('click', event => { if (event.target.closest('a')) menu(false); });
  const index = $('#journal-index');
  if (!index) return;
  const search = $('#search'), sort = $('#sort'), entries = $('#entries');
  const cards = Array.from(entries.querySelectorAll('.card'));
  const categoryNames = {'Economics & Finance': '경제·금융', 'Society': '사회', 'Mathematics & Technology': '수학·기술'};
  const navigation = Array.from(sidebar.querySelectorAll('[data-filter]'));
  const normalize = text => text.normalize('NFKC').toLocaleLowerCase().replace(/\s+/g, ' ').trim();
  const searchText = new Map(cards.map(card => [card, normalize(card.dataset.search)]));
  function readState() {
    const params = new URLSearchParams(location.search);
    return { category: categoryNames[params.get('category')] ? params.get('category') : '',
      year: /^\d{4}$/.test(params.get('year') || '') ? params.get('year') : '',
      month: /^\d{4}-(0[1-9]|1[0-2])$/.test(params.get('month') || '') ? params.get('month') : '',
      q: params.get('q') || '', sort: params.get('sort') === 'asc' ? 'asc' : 'desc', about: location.hash === '#about' };
  }
  let state = readState();
  function title() {
    if (state.category) return categoryNames[state.category];
    if (state.month) return state.month.slice(0, 4) + '년 ' + Number(state.month.slice(5)) + '월 기록';
    if (state.year) return state.year + '년 기록';
    return '전체 기록';
  }
  function render() {
    $('#archive').hidden = state.about;
    $('#about').hidden = !state.about;
    const label = title();
    $('#page-title').textContent = label;
    $('#breadcrumb-current').textContent = label;
    document.title = (state.about ? '소개' : label) + " · Willow's Reading Journal";
    let count = 0;
    const query = normalize(state.q);
    const sorted = cards.slice().sort((a, b) => state.sort === 'asc' ? a.dataset.date.localeCompare(b.dataset.date) : b.dataset.date.localeCompare(a.dataset.date));
    sorted.forEach(card => {
      const visible = (!state.category || card.dataset.category === state.category) &&
        (!state.year || card.dataset.date.startsWith(state.year)) &&
        (!state.month || card.dataset.date.startsWith(state.month)) && searchText.get(card).includes(query);
      card.hidden = !visible;
      entries.appendChild(card);
      if (visible) count++;
    });
    $('#count').textContent = '총 ' + count + '개의 읽기 기록';
    $('#status').textContent = '검색 결과 ' + count + '편';
    $('#empty').hidden = count !== 0;
    const filtered = !!(state.category || state.year || state.month || query);
    $('#empty-title').textContent = filtered ? '검색 결과가 없습니다' : '아직 기록이 없습니다';
    $('#empty-text').textContent = filtered ? '검색어나 선택한 분야, 기간을 확인해 주세요.' : '첫 읽기 기록을 기다리고 있습니다.';
    navigation.forEach(link => {
      const type = link.dataset.filter;
      const active = state.about ? type === 'about' : type === 'all' ? !state.category && !state.year && !state.month : type !== 'about' && state[type] === link.dataset.value;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
      if (active && link.closest('details')) link.closest('details').open = true;
    });
  }
  function saveURL() {
    const url = new URL(location.href);
    ['category', 'year', 'month', 'q', 'sort', 'search'].forEach(key => url.searchParams.delete(key));
    ['category', 'year', 'month', 'q'].forEach(key => { if (state[key]) url.searchParams.set(key, state[key]); });
    if (state.sort === 'asc') url.searchParams.set('sort', 'asc');
    url.hash = state.about ? 'about' : '';
    history.replaceState(null, '', url);
  }
  navigation.forEach(link => link.addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const type = link.dataset.filter;
    state.category = state.year = state.month = '';
    state.about = type === 'about';
    if (['category', 'year', 'month'].includes(type)) state[type] = link.dataset.value;
    state.q = ''; search.value = '';
    saveURL(); render(); menu(false); $('#main').focus(); window.scrollTo(0, 0);
  }));
  search.value = state.q; sort.value = state.sort;
  search.addEventListener('input', () => { state.q = search.value; saveURL(); render(); });
  sort.addEventListener('change', () => { state.sort = sort.value; saveURL(); render(); });
  function restore() { state = readState(); search.value = state.q; sort.value = state.sort; render(); }
  window.addEventListener('popstate', restore);
  window.addEventListener('hashchange', restore);
  $('#search-focus').addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault(); state.about = false; saveURL(); render(); search.focus();
  });
  render();
  if (new URLSearchParams(location.search).get('search') === '1') search.focus();
})();
