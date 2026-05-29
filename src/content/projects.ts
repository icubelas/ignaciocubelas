export interface Project {
  name: string;
  description: string;
  stack: string[];
  url?: string;
  period: string;
}

export const projects: Project[] = [
  {
    name: 'CuentasKlaras',
    description: 'Flask app que ingiere extractos bancarios de Sabadell en formato XLS y genera informes HTML de categorización de gastos. Pipeline de 4 pasos: importación, categorización, merchant matching y reporte.',
    stack: ['Python', 'Flask', 'openpyxl', 'HTML'],
    period: '2024–presente',
  },
  {
    name: 'IdentidadArtificial',
    description: 'Blog sobre sistemas editoriales con IA generativa. Construido con Astro 6, MDX, sistema de memoria editorial, búsqueda semántica con Qdrant y generación dinámica de OG images.',
    stack: ['Astro', 'TypeScript', 'MDX', 'Qdrant', 'Cloudflare'],
    url: 'https://identidadartificial.com',
    period: '2024–presente',
  },
  {
    name: 'SCITP',
    description: 'Motor de categorización automática de transacciones bancarias. Matching de merchants, reglas configurables y pipeline de normalización de datos.',
    stack: ['Python'],
    period: '2024–presente',
  },
];
