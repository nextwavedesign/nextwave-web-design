/* Which articles are on the site right now, and small helpers for showing them. */
import { getCollection, type CollectionEntry } from 'astro:content';
import { cat, type Category } from './blog';
import { today } from '../../blog-desk/posts.mjs';

export type Post = CollectionEntry<'blog'>;
export const THIN = 3;
/* Drafts show while working (astro dev) and in a preview build (BLOG_DRAFTS=1), never on the public site. */
export const SHOW_DRAFTS = import.meta.env.DEV || process.env.BLOG_DRAFTS === '1';

const day = (d: Date) => d.toISOString().slice(0, 10);
export const live = (p: Post) => !p.data.draft && day(p.data.published) <= today();

let cache: Promise<Post[]> | undefined;
export const getPosts = () => (cache ??= getCollection('blog').then((all) => all
  .filter((p) => SHOW_DRAFTS || live(p))
  .sort((a, b) => +b.data.published - +a.data.published || a.data.order - b.data.order))); // newest first, then by `order`

export const url = (p: Post | string) => `/blog/${typeof p === 'string' ? p : p.id}/`;
export const catUrl = (c: Category | string) => `/blog/category/${typeof c === 'string' ? c : c.id}/`;
export const date = (d: Date) => d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
export const iso = day;
export const words = (p: Post) => (p.body ?? '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
export const minutes = (p: Post) => Math.max(1, Math.round(words(p) / 220));
export const inGroup = (posts: Post[], ...g: Category['group'][]) => posts.filter((p) => g.includes(cat(p.data.category).group));

/* The words of an article, ready to print: links to articles that are not live yet become plain text, and tables can scroll on phones. */
export function html(p: Post, posts: Post[]) {
  const ok = new Set(posts.map((x) => x.id));
  return (p.rendered?.html ?? '')
    .replace(/<a href="\/blog\/([a-z0-9-]+)\/">([\s\S]*?)<\/a>/g, (all, id, text) => (ok.has(id) ? all : text))
    .replace(/<table>/g, '<div class="tbl" tabindex="0" role="region" aria-label="Table"><table>').replace(/<\/table>/g, '</table></div>')
    .replace(/<a href="(https?:\/\/[^"]+)"/g, '<a href="$1" rel="noopener"');
}
