import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// Даты публикации/обновления статей журнала — для <lastmod> в sitemap
const journalDates = {
  'speed-is-luxury': '2026-03-18',
  'design-systems': '2026-02-27',
  'ecommerce-2026': '2026-01-30',
  'project-cost': '2025-12-15',
  'astro-islands': '2025-11-20',
};
const buildDate = new Date().toISOString();

// https://astro.build/config
export default defineConfig({
  // Канонический домен: только https и без www
  site: 'https://webcraft.by',
  trailingSlash: 'always',
  output: 'static',
  compressHTML: true,
  integrations: [
    react(),
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize(item) {
        const slug = item.url.match(/\/journal\/([^/]+)\/$/)?.[1];
        item.lastmod = slug && journalDates[slug] ? new Date(journalDates[slug]).toISOString() : buildDate;
        item.changefreq = item.url === 'https://webcraft.by/' || item.url.endsWith('/journal/') ? 'weekly' : 'monthly';
        delete item.priority;
        return item;
      },
    }),
  ],
  image: {
    responsiveStyles: false,
  },
  build: {
    inlineStylesheets: 'auto',
  },
  vite: {
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
        '@components': fileURLToPath(new URL('./src/components', import.meta.url)),
        '@data': fileURLToPath(new URL('./src/data', import.meta.url)),
        '@layouts': fileURLToPath(new URL('./src/layouts', import.meta.url)),
        '@styles': fileURLToPath(new URL('./src/styles', import.meta.url)),
        '@islands': fileURLToPath(new URL('./src/islands', import.meta.url)),
        '@lib': fileURLToPath(new URL('./src/lib', import.meta.url)),
      },
    },
  },
});