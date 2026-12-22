// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import { existsSync, readdirSync, statSync } from 'node:fs';
import { basename, join } from 'node:path';
import { execFileSync } from 'node:child_process';

const PAGES_DIR = 'src/pages';
const ARTICULOS_DIR = 'src/content/articulos';

const sitemapLastmodByPath = buildSitemapLastmodByPath();

// https://astro.build/config
export default defineConfig({
  site: 'https://ignaciocubelas.com',
  // Astro 7 usa 'jsx' por defecto y elimina los espacios entre elementos en línea.
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Sin estos destinos, Vite 8 mete view() dentro de `animation` y el
      // navegador descarta la animación de .reveal (y se pierde -webkit-).
      cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'],
    },
  },

  adapter: cloudflare({ imageService: 'compile' }),
  integrations: [
    sitemap({
      // Páginas legales: indexables no, sitemap no (llevan además noindex)
      filter: (page) =>
        !['/aviso-legal/', '/cookies/', '/privacidad/'].some((p) => page.endsWith(p)),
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

// Fecha real de última modificación: último commit que tocó el archivo.
// mtime no sirve en CI (el checkout de git pone mtime = fecha del build).
function lastmodFor(filePath) {
  try {
    const iso = execFileSync('git', ['log', '-1', '--format=%cI', '--', filePath], { encoding: 'utf8' }).trim();
    if (iso) return new Date(iso);
  } catch { /* sin git (tarball) → fallback */ }
  return statSync(filePath).mtime;
}

function buildSitemapLastmodByPath() {
  const map = new Map();

  if (existsSync(PAGES_DIR)) {
    for (const entry of readdirSync(PAGES_DIR, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        // p.ej. /articulos/index.astro
        const indexFile = join(PAGES_DIR, entry.name, 'index.astro');
        if (existsSync(indexFile)) {
          map.set(`/${entry.name}/`, lastmodFor(indexFile));
        }
      } else if (entry.name.endsWith('.astro')) {
        const filename = basename(entry.name, '.astro');
        const pathname = filename === 'index' ? '/' : `/${filename}/`;
        map.set(pathname, lastmodFor(join(PAGES_DIR, entry.name)));
      }
    }
  }

  // Artículos markdown (recursivo, espeja el glob '**/*.md' de la colección)
  if (existsSync(ARTICULOS_DIR)) {
    for (const file of readdirSync(ARTICULOS_DIR, { recursive: true })) {
      const rel = String(file);
      if (!rel.endsWith('.md')) continue;
      const id = rel.replace(/\\/g, '/').replace(/\.md$/, '');
      map.set(`/articulos/${id}/`, lastmodFor(join(ARTICULOS_DIR, rel)));
    }
  }

  return map;
}
