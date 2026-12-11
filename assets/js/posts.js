/** Read the JSON index and Markdown. No build step or YAML library is needed. */
import { Marked } from '../vendor/marked.esm.js';
import DOMPurify from '../vendor/purify.es.mjs';

export const SITE_ROOT = new URL('../../', import.meta.url);
export const CATEGORY_NAMES = {
  'Economics & Finance': '경제·금융',
  'Society': '사회',
  'Mathematics & Technology': '수학·기술',
};
const bodyCache = new Map();

export function normalize(text) {
  return String(text).normalize('NFKC').toLocaleLowerCase().replace(/\s+/g, ' ').trim();
}

export function articleURL(id) {
  const url = new URL(SITE_ROOT);
  url.searchParams.set('post', id);
  return url;
}

export function safeSourceURL(value) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) ? url : null;
  } catch {
    return null;
  }
}

export async function loadIndex() {
  const response = await fetch(new URL('data/posts.json', SITE_ROOT), { cache: 'no-cache' });
  if (!response.ok) throw new Error('게시물 목록 파일을 읽을 수 없습니다.');
  const posts = await response.json();
  if (!Array.isArray(posts)) throw new Error('posts.json은 게시물 배열이어야 합니다.');
  const ids = new Set();
  for (const post of posts) {
    if (!post || typeof post.id !== 'string' || !/^[a-z0-9][a-z0-9-]*$/.test(post.id) || ids.has(post.id)) {
      throw new Error('게시물 ID가 없거나 중복되어 있습니다.');
    }
    ids.add(post.id);
    for (const field of ['title', 'category', 'file', 'date']) {
      if (typeof post[field] !== 'string' || !post[field]) throw new Error('게시물의 필수 정보를 확인해 주세요.');
    }
    if (!Object.hasOwn(CATEGORY_NAMES, post.category)) throw new Error('게시물 분야의 내부 값을 확인해 주세요.');
    const validDate = /^\d{4}-\d{2}-\d{2}$/.test(post.date) &&
      !Number.isNaN(Date.parse(post.date)) && new Date(post.date).toISOString().slice(0, 10) === post.date;
    if (!validDate) throw new Error('게시물 날짜는 YYYY-MM-DD 형식의 실제 날짜여야 합니다.');
    const file = new URL(post.file, SITE_ROOT);
    if (!post.file.startsWith('_posts/') || !post.file.endsWith('.md') ||
        file.origin !== SITE_ROOT.origin || !file.pathname.startsWith(new URL('_posts/', SITE_ROOT).pathname) ||
        file.search || file.hash) throw new Error('Markdown 경로를 확인해 주세요.');
    post.excerpt = typeof post.excerpt === 'string' ? post.excerpt : '';
  }
  return posts;
}

/** Old front matter remains untouched in the source but is not displayed. */
export function stripFrontMatter(markdown) {
  return markdown.replace(/^\uFEFF/, '').replace(/^---[ \t]*\r?\n[\s\S]*?\r?\n---[ \t]*(?:\r?\n|$)/, '');
}

export function loadMarkdown(post) {
  if (!bodyCache.has(post.file)) {
    const request = fetch(new URL(post.file, SITE_ROOT), { cache: 'no-cache' })
      .then(response => {
        if (!response.ok) throw new Error('게시물 원문 파일을 읽을 수 없습니다: ' + post.file);
        return response.text();
      })
      .then(stripFrontMatter)
      .catch(error => { bodyCache.delete(post.file); throw error; });
    bodyCache.set(post.file, request);
  }
  return bodyCache.get(post.file);
}

/** Read full bodies only when searching; normal list navigation needs just JSON. */
export async function searchPosts(posts, query) {
  const term = normalize(query);
  if (!term) return posts;
  const matches = await Promise.all(posts.map(async post => {
    const body = await loadMarkdown(post);
    return normalize(post.title + ' ' + body).includes(term);
  }));
  return posts.filter((post, index) => matches[index]);
}

function escapeHTML(text) {
  return text.replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
}

// Math is recognized before ordinary Markdown escapes. Code blocks and inline
// code are still handled by Marked, so TeX examples inside code remain literal.
const markdown = new Marked({ gfm: true, breaks: false });
markdown.use({ extensions: [
  {
    name: 'displayMath', level: 'block',
    start: source => source.search(/\$\$|\\\[/),
    tokenizer(source) {
      const match = /^(?:\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\])[ \t]*(?:\r?\n|$)/.exec(source);
      if (match) return { type: 'displayMath', raw: match[0], text: match[1] ?? match[2] };
    },
    renderer: token => '<div class="math-block">\\[' + escapeHTML(token.text.trim()) + '\\]</div>\n',
  },
  {
    name: 'inlineMath', level: 'inline',
    start: source => source.search(/\$|\\\(/),
    tokenizer(source) {
      const match = /^(?:\$(?!\$)([^\n$]+?)\$(?!\$)|\\\(([^\n]+?)\\\))/.exec(source);
      if (match) return { type: 'inlineMath', raw: match[0], text: match[1] ?? match[2] };
    },
    renderer: token => '<span class="math-inline">\\(' + escapeHTML(token.text) + '\\)</span>',
  },
] });

/** The only conversion from article text to HTML always passes through DOMPurify. */
export function renderMarkdown(source) {
  const html = markdown.parse(source);
  return DOMPurify.sanitize(html, {
    USE_PROFILES: { html: true },
    FORBID_TAGS: ['style', 'form', 'input', 'button', 'textarea', 'select'],
    FORBID_ATTR: ['style'],
    SANITIZE_NAMED_PROPS: true,
    RETURN_DOM_FRAGMENT: true,
  });
}
