// astro.config.mjs
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { liveGuides, generalGuides, markdownPages } from './src/lib/guides.mjs';
import { PAGE_UPDATED } from './src/lib/page-dates.mjs';

// lastmod from the guides registry (the same dates the pages show) plus
// page-dates.mjs for home + templates. Unlisted URLs get no lastmod rather
// than a made-up one.
const guides = liveGuides();
const LASTMOD = Object.fromEntries(guides.map((g) => [`https://markpdf.dev${g.path}`, g.updated]));
LASTMOD['https://markpdf.dev/guides/'] = generalGuides().map((g) => g.updated).sort().at(-1);
LASTMOD['https://markpdf.dev/markdown/'] = markdownPages().map((g) => g.updated).sort().at(-1);
for (const [path, date] of Object.entries(PAGE_UPDATED)) LASTMOD[`https://markpdf.dev${path}`] = date;

export default defineConfig({
  site: 'https://markpdf.dev',
  integrations: [
    // Keep auth-gated app routes out of the sitemap — they render empty to
    // crawlers (client:only) and will never rank. Paired with noindex on those
    // pages (see Layout `noindex` prop). Indexable surface = home,
    // templates, guides, calculators.
    sitemap({
      filter: (page) =>
        ![
          // auth-gated app routes (empty to crawlers, noindex)
          'https://markpdf.dev/auth/',
          'https://markpdf.dev/dashboard/',
          'https://markpdf.dev/brand-kit/',
          'https://markpdf.dev/documents/',
          'https://markpdf.dev/documents/new/',
          'https://markpdf.dev/documents/edit/',
          // thin product page (88 words) — noindex until it has real content
          'https://markpdf.dev/pricing/',
          // SOW templates — held from index pending legal review of the
          // contractual language (noindex in their .astro/.md too).
          'https://markpdf.dev/templates/scope-of-work/',
          'https://markpdf.dev/templates/statement-of-work/',
        ].includes(page),
      serialize(item) {
        if (LASTMOD[item.url]) item.lastmod = LASTMOD[item.url];
        return item;
      },
    }),
    react(),
  ],
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  },
});
