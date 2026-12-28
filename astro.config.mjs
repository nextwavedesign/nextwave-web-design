// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { BIZ, UPDATED } from './src/config.ts';

// The `site` value is used for canonical links and the sitemap.
export default defineConfig({
  site: BIZ.URL,
  integrations: [
    // real change dates only (see UPDATED in config.ts)
    sitemap({ customPages: [BIZ.URL + '/demos/biobridge/'], serialize: (item) => { const d = UPDATED[new URL(item.url).pathname]; return d ? { ...item, lastmod: d } : item; } }),
  ],
});
