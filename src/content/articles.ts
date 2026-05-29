export interface Article {
  title: string;
  description: string;
  url: string;
  date: string;
}

export const articles: Article[] = [
  {
    title: 'Qué son los agentes de IA y por qué cambian todo',
    description: 'Los agentes de IA no son solo chatbots más potentes. Son sistemas que pueden planificar, usar herramientas y ejecutar tareas complejas de forma autónoma.',
    url: 'https://identidadartificial.com/blog/que-son-los-agentes-de-ia',
    date: '2026-04',
  },
  {
    title: 'Cómo funciona el contexto en un LLM',
    description: 'La ventana de contexto es el concepto más importante para entender qué pueden y qué no pueden hacer los LLMs. Explicado sin rodeos.',
    url: 'https://identidadartificial.com/blog/como-funciona-el-contexto-en-los-llm',
    date: '2026-04',
  },
  {
    title: 'RAG: Generación Aumentada por Recuperación',
    description: 'Cómo funciona la arquitectura que permite a los LLMs acceder a datos externos actualizados y reducir alucinaciones.',
    url: 'https://identidadartificial.com/blog/que-es-rag-generacion-aumentada-por-recuperacion',
    date: '2026-04',
  },
  {
    title: 'Apple Intelligence y Gemini: el acuerdo Siri',
    description: 'Cómo Google Gemini se convierte en el motor de Apple Intelligence sin tocar los datos de los usuarios. Cronología y arquitectura.',
    url: 'https://identidadartificial.com/blog/apple-intelligence-google-gemini-siri-filtraciones-2026',
    date: '2026-05',
  },
  {
    title: 'Google Spark vs OpenClaw: arquitectura de agentes personales',
    description: 'Dos enfoques opuestos para el mismo problema: un agente de IA que actúa por ti. Análisis de cómo funcionan por dentro.',
    url: 'https://identidadartificial.com/blog/google-spark-vs-openclaw-agentes-personales',
    date: '2026-05',
  },
  {
    title: 'Por qué elegí Astro para un blog de IA',
    description: 'Podría haber elegido Next.js, Hugo o WordPress. Las razones técnicas y las que no son tan técnicas.',
    url: 'https://identidadartificial.com/blog/por-que-astro-para-un-blog-generado-por-ia',
    date: '2026-04',
  },
];
