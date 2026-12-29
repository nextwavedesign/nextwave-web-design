import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES, AUTHORS, CTAS } from './data/blog';

const ids = <T extends { id: string }>(list: T[]) => list.map((x) => x.id) as [string, ...string[]];

/* Every article is one Markdown file in src/content/blog/. The build stops with a clear message if a field is missing or wrong. */
const blog = defineCollection({
  loader: glob({ pattern: ['*.md', '!_*.md'], base: './src/content/blog' }),
  schema: z.object({
    title: z.string().min(10),
    seoTitle: z.string().max(60),                 // shown in the browser tab and in Google
    description: z.string().min(70).max(158),     // the text under the title in Google
    category: z.enum(ids(CATEGORIES)),
    industry: z.string(),
    tags: z.array(z.string()).min(1).max(5),
    author: z.enum(ids(AUTHORS)),
    published: z.coerce.date(),                   // goes live on or after this date, once draft is false
    updated: z.coerce.date().optional(),          // only when the article really changed
    draft: z.boolean().default(true),             // true = never shown on the public site
    featured: z.boolean().default(false),         // the big article at the top of /blog/
    order: z.number().default(99),
    kind: z.enum(['guide', 'announcement', 'demonstration']).default('guide'),
    image: z.string(),                            // name in /public/images/blog/, without the size
    imageAlt: z.string().min(20),
    keyword: z.string(),                          // the one search this article is for
    canonical: z.string().url().optional(),
    related: z.array(z.string()).max(3).default([]),
    services: z.array(z.object({ label: z.string(), href: z.string() })).min(1).max(4),
    cta: z.enum(Object.keys(CTAS) as [string, ...string[]]),
    sources: z.array(z.object({ title: z.string(), url: z.string().url() })).default([]),
  }),
});
export const collections = { blog };
