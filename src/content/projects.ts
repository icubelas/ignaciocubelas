export interface Project {
  name: string;
  description: string;
  stack: string[];
  url?: string;
  period: string;
}

export const projects: Project[] = [
  {
    name: 'IdentidadArtificial',
    description: 'Blog sobre sistemas editoriales con IA generativa. Construido con Astro 6, MDX, sistema de memoria editorial, búsqueda semántica con Qdrant y generación dinámica de OG images.',
    stack: ['Astro', 'TypeScript', 'MDX', 'Qdrant', 'Cloudflare'],
    url: 'https://identidadartificial.com',
    period: '2024–presente',
  },
];
