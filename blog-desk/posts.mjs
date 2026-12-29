// Reads the article files in src/content/blog without any extra packages.
// Used by astro.config.mjs (sitemap) and by the checks in this folder.
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

export const DIR = fileURLToPath(new URL('../src/content/blog/', import.meta.url));
export const THIN = 3; // a category page is kept out of Google until it has this many articles

export const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' });

export function readPosts(dir = DIR) {
  return readdirSync(dir).filter((f) => f.endsWith('.md') && !f.startsWith('_')).map((f) => {
    const raw = readFileSync(join(dir, f), 'utf8').replace(/\r\n/g, '\n');
    const [, head = '', body = ''] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) || [];
    const get = (k) => (head.match(new RegExp(`^${k}:[ \\t]*(.*)$`, 'm'))?.[1] ?? '').trim().replace(/^(["'])(.*)\1$/, '$2');
    return { slug: f.slice(0, -3), head, body, get, title: get('title'), category: get('category'), keyword: get('keyword'), published: get('published'), updated: get('updated'), draft: get('draft') !== 'false' };
  });
}
/* Live = approved (draft: false) and the publish date has arrived. */
export const isLive = (p, now = today()) => !p.draft && p.published <= now;
