/* The small file the blog search reads. */
import { cat } from '../../data/blog';
import { getPosts, url, minutes, date } from '../../data/posts';
export const getStaticPaths = async () => ((await getPosts()).length ? [{ params: { index: 'search' } }] : []);
export const GET = async () => new Response(JSON.stringify((await getPosts()).map((p) => ({
  t: p.data.title, d: p.data.description, u: url(p), c: p.data.category, cn: cat(p.data.category).n, i: p.data.industry, g: p.data.tags, f: p.data.featured, m: minutes(p), w: date(p.data.published),
  h: [...(p.body ?? '').matchAll(/^##+ (.+)$/gm)].map((m) => m[1]).join(' | '), img: `/images/blog/${p.data.image}-640.avif`,
}))), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
