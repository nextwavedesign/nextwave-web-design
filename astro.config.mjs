// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { BIZ, UPDATED } from './src/config.ts';
import { readPosts, isLive, THIN } from './blog-desk/posts.mjs';

// Blog: articles carry their own dates, and category pages with too few articles stay out of the sitemap
const live = readPosts().filter((p) => isLive(p));
const changed = Object.fromEntries(live.map((p) => [`/blog/${p.slug}/`, p.updated || p.published]));
const newest = Object.values(changed).sort().at(-1);
const inSitemap = (page) => {
  const path = new URL(page).pathname;
  if (path.startsWith('/demos/') || path.startsWith('/samples/') || path === '/404/') return false;
  const category = path.match(/^\/blog\/category\/([^/]+)\/$/)?.[1];
  if (category) return live.filter((p) => p.category === category).length >= THIN;
  const article = path.match(/^\/blog\/([^/]+)\/$/)?.[1];
  return !article || path in changed;
};

// The `site` value is used for canonical links and the sitemap.
export default defineConfig({
  site: BIZ.URL,
  integrations: [
    // real change dates only (see UPDATED in config.ts)
    sitemap({ filter: inSitemap, serialize: (item) => { const path = new URL(item.url).pathname; const d = UPDATED[path] || changed[path] || (path === '/blog/' ? newest : undefined); return d ? { ...item, lastmod: d } : item; } }),
  ],
});
