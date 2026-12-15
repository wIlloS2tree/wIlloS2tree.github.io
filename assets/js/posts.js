/** Read the JSON index and Markdown. No build step or YAML library is needed. */
import { Marked } from '../vendor/marked.esm.js';
import DOMPurify from '../vendor/purify.es.mjs';
import { getLanguage, t } from './i18n.js?v=5';

export const SITE_ROOT = new URL('../../', import.meta.url);
export const CATEGORY_NAMES = {
  'Economics & Finance': '경제·금융',
  'Society': '사회·정치',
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
  if (!response.ok) throw new Error(t('indexError'));
  const posts = await response.json();
  if (!Array.isArray(posts)) throw new Error(t('invalidIndex'));
  const ids = new Set();
  for (const post of posts) {
    if (!post || typeof post.id !== 'string' || !/^[a-z0-9][a-z0-9-]*$/.test(post.id) || ids.has(post.id)) {
      throw new Error(t('invalidId'));
    }
    ids.add(post.id);
    for (const field of ['title', 'category', 'file', 'date']) {
      if (typeof post[field] !== 'string' || !post[field]) throw new Error(t('invalidField'));
    }
    if (!Object.hasOwn(CATEGORY_NAMES, post.category)) throw new Error(t('invalidCategory'));
    const validDate = /^\d{4}-\d{2}-\d{2}$/.test(post.date) &&
      !Number.isNaN(Date.parse(post.date)) && new Date(post.date).toISOString().slice(0, 10) === post.date;
    if (!validDate) throw new Error(t('invalidDate'));
    const file = new URL(post.file, SITE_ROOT);
    if (!post.file.startsWith('_posts/') || !post.file.endsWith('.md') ||
        file.origin !== SITE_ROOT.origin || !file.pathname.startsWith(new URL('_posts/', SITE_ROOT).pathname) ||
        file.search || file.hash) throw new Error(t('invalidFile'));
    for (const translation of Object.values(post.translations || {})) {
      if (!translation || typeof translation.title !== 'string' || typeof translation.excerpt !== 'string' || typeof translation.file !== 'string') throw new Error(t('invalidTranslation'));
      const translatedFile = new URL(translation.file, SITE_ROOT);
      if (!translation.file.startsWith('_posts/') || !translation.file.endsWith('.md') || translatedFile.origin !== SITE_ROOT.origin || !translatedFile.pathname.startsWith(new URL('_posts/', SITE_ROOT).pathname) || translatedFile.search || translatedFile.hash) throw new Error(t('invalidFile'));
    }
    post.excerpt = typeof post.excerpt === 'string' ? post.excerpt : '';
  }
  return posts;
}

/** Old front matter remains untouched in the source but is not displayed. */
export function stripFrontMatter(markdown) {
  return markdown.replace(/^\uFEFF/, '').replace(/^---[ \t]*\r?\n[\s\S]*?\r?\n---[ \t]*(?:\r?\n|$)/, '');
}

export function localizedPost(post) {
  const translation = post.translations?.[getLanguage()];
  return translation ? { ...post, ...translation } : post;
}

export function loadMarkdown(post) {
  const file = localizedPost(post).file;
  if (!bodyCache.has(file)) {
    const request = fetch(new URL(file, SITE_ROOT), { cache: 'no-cache' })
      .then(response => {
        if (!response.ok) throw new Error(t('bodyError') + file);
        return response.text();
      })
      .then(stripFrontMatter)
      .catch(error => { bodyCache.delete(file); throw error; });
    bodyCache.set(file, request);
  }
  return bodyCache.get(file);
}

/** Read full bodies only when searching; normal list navigation needs just JSON. */
export async function searchPosts(posts, query) {
  const term = normalize(query);
  if (!term) return posts;
  const matches = await Promise.all(posts.map(async post => {
    const body = await loadMarkdown(post);
    const local = localizedPost(post);
    return normalize(local.title + ' ' + local.excerpt + ' ' + body).includes(term);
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
