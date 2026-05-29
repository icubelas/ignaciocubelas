export interface Experience {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

export const experience: Experience[] = [
  {
    role: 'Project Manager — Digitalización PYMES',
    company: 'Galicia Business School',
    period: '2024–presente',
    bullets: [
      'Gestiono la transformación digital de PYMEs: detecto qué herramientas tienen sentido para cada negocio y acompaño la implantación.',
      'Resuelvo problemas técnicos en tiempo real durante formaciones — desde configuración de plataformas hasta producción de contenido multimedia.',
    ],
  },
  {
    role: 'Socio fundador',
    company: 'Escuela de Auxiliares de Vuelo Aura',
    period: '2018–presente',
    bullets: [
      '8 años gestionando un negocio real: operaciones, expansión a 3 ciudades, decisiones estratégicas con recursos limitados.',
      'Aprendí a priorizar, mantener criterio bajo presión y gestionar múltiples responsabilidades al mismo tiempo.',
    ],
  },
  {
    role: 'Vocal — Junta Directiva',
    company: 'AJE Pontevedra',
    period: '2018–2024',
    bullets: [
      '6 años en estrategia empresarial y representación de emprendedores en Galicia.',
    ],
  },
  {
    role: 'Responsable de Comunicación y RRSS',
    company: 'Grupo ABC_ES',
    period: '2011–2018',
    bullets: [
      '7 años construyendo estrategia de comunicación y marca con equipo propio de 4 personas.',
      'Aprendí a traducir objetivos de negocio en mensajes que funcionan — habilidad que hoy aplico cuando explico tecnología a quien no la domina.',
    ],
  },
];
