# Blog desk

Articles are Markdown files in `src/content/blog/`. One file is one article, and its file name is its address:
`choose-web-design-company-sacramento.md` becomes `/blog/choose-web-design-company-sacramento/`.

This folder is never published. It holds the plan, the checks and the workflow.

## Publish an article

1. Open its file in `src/content/blog/`.
2. Read it all the way through. It goes out under your name.
3. Change `draft: true` to `draft: false`.
4. Commit and push. The site updates by itself.

It goes live on its `published` date. If that date is in the future, the site has to be rebuilt on or after that day
(any push does it), because these are plain pages with nothing running in the background.

The Blog link in the About menu and footer, the category pages, the RSS feed and the sitemap entries all appear by themselves once the
first article is live. Until then the public site has no blog pages at all.

## Other jobs

| Job | How |
|---|---|
| Start a draft | `npm run blog:new -- "Title"` (uses `plan.json` if the title is in it) |
| See drafts on your computer | `npm run dev`, then open `/blog/` |
| Check everything | `npm run build`, then `npm run blog:check` |
| Take an article down | Set `draft: true`, and add a redirect in `public/_redirects` if it has been live |
| Correct an article | Edit it. Set `updated:` only if the content really changed |
| Put one at the top of /blog/ | `featured: true` on one article only |
| Fill in "Most read" | Add addresses to `POPULAR` in `src/data/blog.ts`, from real visitor numbers |

## Pictures

Each article needs five files in `public/images/blog/`: `name-640.avif`, `name-1080.avif`, `name-1600.avif`,
`name-1080.webp` (all 16:9) and `name-share.jpg` (1200 x 630). Use our own artwork, screenshots or photos.

## Rules

- One search phrase, one page. `plan.json` lists who owns what, and `blog:check` stops clashes.
- No number without a source. No invented customers, results, reviews or authors.
- Say if an example is a client, our own business or a sample.
- A category page stays out of Google until it has three live articles.
- Never change an address once it is live without a redirect.
- History of every change is in Git (GitHub Desktop, History tab). That is the audit trail.
