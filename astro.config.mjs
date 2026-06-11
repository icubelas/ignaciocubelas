// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import { existsSync, readdirSync, statSync } from 'node:fs';
import { basename, join } from 'node:path';

const PAGES_DIR = 'src/pages';
const ARTICULOS_DIR = 'src/content/articulos';

const sitemapLastmodByPath = buildSitemapLastmodByPath();

// https://astro.build/config
export default defineConfig({
  site: 'https://ignaciocubelas.com',
  vite: {
    plugins: [tailwindcss()]
  },

  adapter: cloudflare({ imageService: 'compile' }),
  integrations: [
    sitemap({
      serialize(item) {
        const pathname = new URL(item.url).pathname;
        const lastmod = sitemapLastmodByPath.get(pathname);
        if (lastmod) {
          item.lastmod = lastmod.toISOString();
        }
        return item;
      },
    }),
  ],
});

function buildSitemapLastmodByPath() {
  const map = new Map();

  // Páginas raíz .astro
  if (existsSync(PAGES_DIR)) {
    for (const file of readdirSync(PAGES_DIR)) {
      if (!file.endsWith('.astro')) continue;
      const filename = basename(file, '.astro');
      const pathname = filename === 'index' ? '/' : `/${filename}/`;
      map.set(pathname, statSync(join(PAGES_DIR, file)).mtime);
    }
  }

  // Subdirectorios de pages (p.ej. /articulos/index.astro, /articulos/[slug].astro)
  if (existsSync(PAGES_DIR)) {
    for (const entry of readdirSync(PAGES_DIR, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const subDir = join(PAGES_DIR, entry.name);
      const indexFile = join(subDir, 'index.astro');
      if (existsSync(indexFile)) {
        map.set(`/${entry.name}/`, statSync(indexFile).mtime);
      }
    }
  }

  // Artículos markdown — usa mtime del archivo .md
  if (existsSync(ARTICULOS_DIR)) {
    for (const file of readdirSync(ARTICULOS_DIR)) {
      if (!file.endsWith('.md')) continue;
      const slug = basename(file, '.md');
      map.set(`/articulos/${slug}/`, statSync(join(ARTICULOS_DIR, file)).mtime);
    }
  }

  return map;
}
