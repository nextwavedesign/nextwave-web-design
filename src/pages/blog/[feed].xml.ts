import { BIZ } from '../../config';
import { cat, author } from '../../data/blog';
import { getPosts, url } from '../../data/posts';
export const getStaticPaths = async () => ((await getPosts()).length ? [{ params: { feed: 'rss' } }] : []);
const x = (s: string) => s.replace(/[<>&"']/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' })[c]!);
export const GET = async () => {
  const items = (await getPosts()).slice(0, 30).map((p) => `<item><title>${x(p.data.title)}</title><link>${BIZ.URL}${url(p)}</link><guid isPermaLink="true">${BIZ.URL}${url(p)}</guid><description>${x(p.data.description)}</description><category>${x(cat(p.data.category).n)}</category><dc:creator>${x(author(p.data.author).name)}</dc:creator><pubDate>${new Date(+p.data.published + 17 * 36e5).toUTCString()}</pubDate></item>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/"><channel><title>${x(BIZ.NAME)} blog</title><link>${BIZ.URL}/blog/</link><description>Sacramento web design, local SEO, custom software and AI for business owners.</description><language>en-us</language><atom:link href="${BIZ.URL}/blog/rss.xml" rel="self" type="application/rss+xml"/>${items.join('')}</channel></rss>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
