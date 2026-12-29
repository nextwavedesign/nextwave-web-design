// Checks every article before it is published. Run: npm run blog:check   (after a build, it also checks every link)
// Problems must be fixed. Notes are for a person to judge.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { readPosts, isLive } from './posts.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const plan = JSON.parse(readFileSync(join(root, 'blog-desk/plan.json'), 'utf8'));
const posts = readPosts();
let bad = 0;
const problem = (w, m) => { bad++; console.log(`  PROBLEM  ${w}: ${m}`); };
const note = (w, m) => console.log(`  note     ${w}: ${m}`);
const seen = { title: {}, keyword: {}, description: {} };
const linkTo = new Set(posts.flatMap((p) => [...p.body.matchAll(/\]\(\/blog\/([a-z0-9-]+)\//g)].map((m) => m[1]).filter((s) => s !== p.slug)));
const year = 365 * 864e5;

console.log(`Checking ${posts.length} articles\n`);
for (const p of posts) {
  const w = p.slug, say = (m) => problem(w, m);
  for (const k of ['title', 'keyword', 'description']) {
    const v = p.get(k).toLowerCase();
    if (!v) say(`no ${k}`); else if (seen[k][v]) say(`same ${k} as ${seen[k][v]}`); else seen[k][v] = w;
  }
  const clash = plan.pages.find((x) => x.keyword === p.keyword.toLowerCase());
  if (clash) say(`targets "${p.keyword}", which belongs to ${clash.page}`);
  const other = plan.articles.find((x) => x.keyword === p.keyword.toLowerCase() && x.slug && x.slug !== w);
  if (other) say(`targets the same search as ${other.slug}`);
  if (!plan.articles.some((x) => x.slug === w)) note(w, 'not in blog-desk/plan.json yet');
  const img = p.get('image');
  for (const f of ['-640.avif', '-1080.avif', '-1600.avif', '-1080.webp', '-share.jpg']) if (!existsSync(join(root, 'public/images/blog', img + f))) say(`missing picture ${img}${f}`);
  if (/^# /m.test(p.body)) say('has a second main heading. Start sections with ##');
  if (/!\[\s*\]\(|<img(?![^>]*\salt="[^"]+)/.test(p.body)) say('a picture has no description');
  if (/lorem ipsum|TODO|TBD|\[insert|xxx/i.test(p.body)) say('placeholder text left in');
  if (/\/software-development\.html|workers\.dev\/admin|api[_-]?key\s*[:=]|sk-[a-z0-9]{10}/i.test(p.body)) say('looks like private information');
  if (/813-7550/.test(p.head + p.body)) say("shows Rogue's phone number instead of NextWave's");
  if (/\b(guaranteed? (first|#1|number one|top)|rank #1)\b/i.test(p.body)) note(w, 'mentions a ranking guarantee. Make sure it is not a promise');
  if (/\d+(\.\d+)?\s?(%|percent)/.test(p.body) && !/^\s*- \{ title:/m.test(p.head)) say('has a percentage but no source listed');
  if (/FDA|GxP|HIPAA/.test(p.body)) note(w, 'mentions a regulation. Check the wording claims no certification');
  if (!linkTo.has(w)) note(w, 'no other article links here (orphan)');
  if ((p.body.match(/\]\(\/(?!blog)/g) || []).length < 1) note(w, 'no link to a service, pricing or portfolio page in the text');
  const last = Date.parse(p.updated || p.published);
  if (Date.now() - last > year) note(w, 'more than a year old. Review it');
  console.log(`  ${isLive(p) ? 'live ' : p.draft ? 'draft' : 'waits'}    ${p.published}  ${w}`);
}

// every link in the built blog pages, including anchors on other pages
const dist = join(root, 'dist');
if (existsSync(join(dist, 'index.html'))) {
  const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith('.html') ? [join(d, e.name)] : []));
  const files = walk(dist).filter((f) => !/[\\/](samples|demos)[\\/]/.test(f));
  const cache = {}, html = (f) => (cache[f] ??= readFileSync(f, 'utf8'));
  let n = 0;
  for (const f of files) for (const [, href] of html(f).matchAll(/<a [^>]*href="([^"]+)"/g)) {
    if (!href.startsWith('/') && !href.startsWith('#')) continue;
    n++;
    const [path, hash] = href.replace(/&amp;/g, '&').split('?')[0].split('#');
    const target = path ? join(dist, path, /\.\w+$/.test(path) ? '' : 'index.html') : f;
    const from = f.slice(dist.length);
    if (!existsSync(target)) { if (!/^\/(samples|demos|video)\//.test(path)) problem(from, `broken link to ${href}`); }
    else if (hash && target.endsWith('.html') && !html(target).includes(`id="${hash}"`)) problem(from, `nothing named #${hash} at ${path || 'this page'}`);
  }
  console.log(`\n${n} links checked on ${files.length} pages`);
} else console.log('\nLinks were not checked. Run "npm run build" first.');
console.log(bad ? `\n${bad} problem(s) to fix` : '\nNo problems');
process.exit(bad ? 1 : 0);
