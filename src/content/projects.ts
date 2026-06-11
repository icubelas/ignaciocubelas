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
  {
    name: 'CuentasKlaras',
    description: 'Una app interna que convierte los XLS que exporta el banco en un informe financiero legible. Cada revisión de cuentas era una tarde de Excel manual; ahora son segundos.',
    purpose: 'Eliminar la fricción de revisar las finanzas personales: subir el fichero del banco, obtener el informe. Sin tocar una celda.',
    system: 'Pipeline de cuatro pasos en Python y Flask: importación del XLS, categorización de movimientos, matching de comercios contra un conjunto de reglas configurables, y generación del informe en HTML.',
    demonstrates: 'Que automatizar una tarea repetitiva no requiere una plataforma grande: a veces basta con entender bien el problema, definir las reglas y dejar que la máquina haga el trabajo tedioso.',
    stack: ['Python', 'Flask', 'XLS parsing', 'HTML'],
    period: '2024–presente',
  },
  {
    name: 'SCITP',
    description: 'Motor de categorización de transacciones bancarias. Clasifica automáticamente miles de movimientos y marca como dudosos solo los casos sin match exacto, para que la revisión humana sea mínima.',
    purpose: 'Resolver el problema de clasificar a mano grandes volúmenes de movimientos bancarios: inviable, lento y propenso a error.',
    system: 'Motor en Python con un sistema de reglas y matching configurable. Los movimientos con match exacto se clasifican solos; los que no encajan quedan etiquetados como dudosos para revisión explícita.',
    demonstrates: 'Cómo un sistema de reglas bien diseñado puede hacerse cargo del trabajo repetitivo y dejar el criterio humano solo donde de verdad hace falta.',
    stack: ['Python'],
    period: '2024–presente',
  },
];
