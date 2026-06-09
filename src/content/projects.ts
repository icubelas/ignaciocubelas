export interface Project {
  name: string;
  description: string;
  purpose: string;
  system: string;
  demonstrates: string;
  stack: string[];
  url?: string;
  period: string;
}

export const projects: Project[] = [
  {
    name: 'IdentidadArtificial',
    description: 'Publicación sobre inteligencia artificial, sistemas editoriales y tecnología aplicada. Un lugar para pensar con calma qué cambia de verdad cuando la IA entra en el trabajo diario.',
    purpose: 'Existe para separar utilidad real de ruido: observar herramientas, probar flujos y convertir aprendizaje técnico en criterio público.',
    system: 'Detrás hay Astro, MDX, memoria editorial, búsqueda semántica con Qdrant y generación dinámica de imágenes sociales.',
    demonstrates: 'Muestra una forma de trabajar: escribir, construir, automatizar y mantener un sistema propio sin delegar el criterio en plataformas cerradas.',
    stack: ['Astro', 'TypeScript', 'MDX', 'Qdrant', 'Cloudflare'],
    url: 'https://identidadartificial.com',
    period: '2024–presente',
  },
];
