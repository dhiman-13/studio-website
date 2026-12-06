import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site, missingValues } from './src/data/site.js';

const missing = missingValues();
if (missing.length) {
  console.log(`\n[S.K. Studio] ${missing.length} config values not filled in yet (hidden on the site): ${missing.join(', ')}\n`);
}

export default defineConfig({
  site: site.url,
  output: 'static',
  trailingSlash: 'never',
  // /gallery.html is served as /gallery; CSS is inlined so the first paint needs no extra request
  build: { format: 'file', inlineStylesheets: 'always' },
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      changefreq: 'monthly',
    }),
  ],
});
