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
    name: 'Asistente IA en VPS propio',
    description: 'Un asistente diario corriendo en un VPS de Contabo sobre OpenClaw: hablo con él por Telegram, ejecuta tareas recurrentes con cron, y publica contenido en producción cuando le doy luz verde. El plano de control único que echaba de menos entre Claude Code y Opencode.',
    purpose: 'Centralizar mis modelos y automatizaciones en un solo asistente, accesible desde cualquier sitio por Telegram, sin exponer puertos públicos. Claude OAuth para pensar y decidir; DeepSeek API para ejecutar barato. Que el VPS trabaje aunque yo no esté mirando.',
    system: 'OpenClaw Gateway como daemon systemd en Ubuntu 24.04, bind loopback, acceso solo por SSH tunnel. Canal Telegram con allowlist. Cron jobs para Morning Brief, Daily Close y Weekly Review. Skill propia que clona IdentidadArtificial, genera posts, y despliega a Cloudflare — con approval gate humano por chat.',
    demonstrates: 'Infraestructura de IA propia, segura y productiva sin depender de SaaS. Un asistente que no solo responde: ejecuta, publica y recuerda. Separación real entre modelo orquestador y modelos ejecutores con control de costes.',
    stack: ['OpenClaw', 'Node.js', 'systemd', 'Telegram Bot API', 'SSH', 'Claude API', 'DeepSeek API', 'Wrangler'],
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
