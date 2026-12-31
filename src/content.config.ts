import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articulos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: 'src/content/articulos' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    tags: z.array(z.string()).optional(),
    // Rótulos unidos por flechas en la tarjeta de la portada.
    pasos: z.array(z.string()).min(2).max(3).optional(),
    draft: z.boolean().optional().default(false),
    cover: image().optional(),
  }),
});

export const collections = { articulos };
