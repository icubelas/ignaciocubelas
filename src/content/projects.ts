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
    description: 'Una publicación sobre IA, sistemas editoriales y tecnología aplicada. El sitio donde pienso, sin prisa, qué cambia en el trabajo cuando la IA entra de verdad — y qué es solo ruido con buen marketing.',
    purpose: 'Existe para separar lo útil del hype: probar herramientas, romper flujos, y dejar por escrito lo que aprendo para que sea criterio y no opinión.',
    system: 'Por dentro: Astro, MDX, una memoria editorial propia, búsqueda semántica con Qdrant y generación automática de las imágenes sociales.',
    demonstrates: 'Es una forma de trabajar hecha sitio web: escribir, construir, automatizar y mantener un sistema propio sin entregarle el criterio a una plataforma cerrada.',
    stack: ['Astro', 'TypeScript', 'MDX', 'Qdrant', 'Cloudflare'],
    url: 'https://identidadartificial.com',
    period: '2024–presente',
  },
];
