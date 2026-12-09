import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://xuhf.pages.dev',
  trailingSlash: 'never',
  redirects: {
    '/pitch/ai': '/',
    '/pitch/data': '/',
    '/tour': '/',
    '/projects': '/#cases',
    '/files/credentials/cet4.pdf': '/files/credentials/cet4.jpg',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/resume'),
    }),
  ],
});
