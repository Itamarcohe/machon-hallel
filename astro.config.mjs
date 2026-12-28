import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://machon-hallel.co.il',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
