import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import manifest from '../assets/covers/manifest.json';

export const prerender = true;

type ManifestEntry = { length: number };
const coverManifest = manifest as Record<string, ManifestEntry>;

export async function GET(context: APIContext) {
  const posts = (await getCollection('articulos', ({ data }) => !data.draft))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  return rss({
    title: 'Ignacio Cubelas: artículos',
    description: 'Artículos de Ignacio Cubelas sobre inteligencia artificial, automatización y las herramientas que prueba.',
    site: context.site!,
    customData: '<language>es-ES</language>',
    items: posts.map(post => {
      const entry = coverManifest[post.id];
      // PNG con URL estable copiado por scripts/generate-covers.mjs a public/covers/
      const imageUrl = entry && post.data.cover
        ? new URL(`/covers/${post.id}.png`, context.site).href
        : undefined;

      return {
        title: post.data.title,
        description: post.data.description,
        pubDate: post.data.pubDate,
        link: `/articulos/${post.id}/`,
        ...(imageUrl && entry
          ? { enclosure: { url: imageUrl, type: 'image/png', length: entry.length } }
          : {}),
      };
    }),
  });
}
