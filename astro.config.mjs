// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://kyukyunyorituryo.github.io',
  base: '/webnovel/',

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap()]
});