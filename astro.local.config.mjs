// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Local-only dev config. It skips the Cloudflare adapter because this sandbox
// blocks the internal inspector port used by the Cloudflare Vite plugin.
export default defineConfig({
  site: 'https://ignaciocubelas.com',
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [sitemap({ lastmod: new Date() })]
});
