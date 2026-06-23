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
    name: 'OpenClaw',
    description: 'Un asistente personal local-first con Gateway persistente que conecta modelos, agentes, herramientas, canales de mensajería, automatizaciones, plugins y skills. La pieza que faltaba para orquestar con un modelo y ejecutar con otro desde un solo plano de control.',
    purpose: 'Tener un asistente diario corriendo en mi propio VPS, sin depender de un dashboard SaaS. Unificar suscripciones OAuth y APIs por token en un solo punto: Claude para decidir, DeepSeek para ejecutar.',
    system: 'Gateway WebSocket en Ubuntu 24.04 sobre VPS, accesible vía SSH tunnel y Tailscale. Agentes con perfiles de herramienta por canal. Cron para informes recurrentes. Skills propias para rutinas: VPS, SEO, finanzas, investigación.',
    demonstrates: 'Ejecutar un asistente de IA sobre infraestructura propia de forma segura. Separar el modelo que orquesta del que ejecuta, con costes controlados y sin exponer herramientas peligrosas a canales externos.',
    stack: ['Node.js', 'WebSocket', 'SQLite', 'systemd', 'Tailscale', 'Claude API', 'DeepSeek API'],
    url: 'https://github.com/openclaw/openclaw',
    period: '2026–presente',
  },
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
