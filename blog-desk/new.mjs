// Starts a new draft. Run: npm run blog:new -- "The title of the article"
import { existsSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DIR, today } from './posts.mjs';
const title = process.argv.slice(2).join(' ').trim();
if (!title) { console.log('Add a title: npm run blog:new -- "Your title"'); process.exit(1); }
const slug = title.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').split('-').slice(0, 8).join('-');
const file = join(DIR, `${slug}.md`);
if (existsSync(file)) { console.log(`${slug}.md already exists`); process.exit(1); }
const plan = JSON.parse(readFileSync(new URL('./plan.json', import.meta.url), 'utf8')).articles.find((a) => a.title.toLowerCase() === title.toLowerCase());
const q = (s) => JSON.stringify(s);
writeFileSync(file, `---
title: ${q(title)}
seoTitle: ${q(title.slice(0, 60))}
description: Write 70 to 158 characters that say what the reader will learn and why it is worth their time.
category: ${plan?.category ?? 'sacramento-web-design'}
industry: All local businesses
tags: [Change me]
author: mike
published: ${plan?.date ?? today()}
draft: true
image: ${slug}
imageAlt: Describe the picture for someone who cannot see it
keyword: ${plan?.keyword ?? 'the one search this answers'}
related: []
services:
  - { label: Small business website design, href: ${plan?.servicePage ?? '/services/website-design/'} }
cta: estimate
sources: []
---

Start with the reader's situation.

## First section
`);
console.log(`Created src/content/blog/${slug}.md as a draft`);
