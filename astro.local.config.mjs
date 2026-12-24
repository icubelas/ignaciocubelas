// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Local-only dev config. It skips the Cloudflare adapter because this sandbox
// blocks the internal inspector port used by the Cloudflare Vite plugin.
export default defineConfig({
  site: 'https://ignaciocubelas.com',
  // Igual que en astro.config.mjs, para que el HTML y el CSS locales sean los de producción.
  compressHTML: true,
  vite: {
    plugins: [tailwindcss(), workersSimulado()],
    build: {
      cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'],
    },
  },
  integrations: [sitemap({ lastmod: new Date() }), sinRutasDeServidor()]
});

// Sin adaptador, Astro rechaza las rutas de servidor. Aquí /api/contact se trata
// como estática solo para poder construir: el formulario no funciona en local.
function sinRutasDeServidor() {
  return {
    name: 'sin-rutas-de-servidor',
    hooks: {
      'astro:route:setup': ({ route }) => {
        if (route.component.endsWith('src/pages/api/contact.ts')) route.prerender = true;
      },
    },
  };
}

function workersSimulado() {
  const id = '\0cloudflare-workers-simulado';
  return {
    name: 'cloudflare-workers-simulado',
    enforce: 'pre',
    resolveId: (/** @type {string} */ origen) => (origen === 'cloudflare:workers' ? id : undefined),
    load: (/** @type {string} */ modulo) => (modulo === id ? 'export const env = {};' : undefined),
  };
}
