// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { BIZ } from './src/config.ts';

// The `site` value is used for canonical links and the sitemap.
export default defineConfig({
  site: BIZ.URL,
  integrations: [sitemap()],
});
