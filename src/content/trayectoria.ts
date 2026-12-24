// Trayectoria profesional. La usa el componente Trayectoria en la portada
// (resumen) y en /experiencia (con meses).

/** Primer año del eje del gráfico y número de años que cubre. */
export const INICIO = 2011;
export const ANOS = 16;

export interface Etapa {
  nombre: string;
  tipo: 'empresa' | 'propio' | 'asociacion';
  /** Años desde INICIO hasta el comienzo (los meses, en fracción). */
  desde: number;
  /** Duración en años. */
  dura: number;
  sigue?: boolean;
  resumen: { papel: string; aprendi?: string; periodo: string };
  detalle: { papel: string; periodo: string };
}

export const etapas: Etapa[] = [
  {
    nombre: 'Grupo ABC',
    tipo: 'empresa',
    desde: 0.42,
    dura: 6.95,
    resumen: {
      papel: 'Comunicación, marketing y soporte técnico.',
      aprendi: 'Aprendí a hablar el idioma de comunicación y el de sistemas.',
      periodo: '2011 a 2018',
    },
    detalle: { papel: 'Comunicación, marketing y soporte técnico', periodo: 'Junio de 2011 a mayo de 2018' },
  },
  {
    nombre: 'Sociment',
    tipo: 'empresa',
    desde: 6.17,
    dura: 1.6,
    resumen: { papel: 'Puse en marcha y dirigí la delegación de Galicia.', periodo: '2017 a 2018' },
    detalle: { papel: 'Director de la delegación de Galicia', periodo: 'Marzo de 2017 a octubre de 2018' },
  },
  {
    nombre: 'AJE Pontevedra',
    tipo: 'asociacion',
    desde: 7.25,
    dura: 6.05,
    resumen: {
      papel: 'Vocal de la junta directiva de esta asociación de jóvenes empresarios.',
      periodo: '2018 a 2024',
    },
    detalle: { papel: 'Vocal de la junta directiva', periodo: 'Abril de 2018 a abril de 2024' },
  },
  {
    nombre: 'Aura CRP',
    tipo: 'propio',
    desde: 7.67,
    dura: 5.88,
    resumen: {
      papel: 'Captación y venta de formación. Empleado, después autónomo y socio.',
      aprendi: 'Aprendí lo que cuesta una hora de trabajo manual repetida, porque la he pagado.',
      periodo: '2018 a 2024',
    },
    detalle: { papel: 'Captación y venta de formación', periodo: 'Septiembre de 2018 a julio de 2024' },
  },
  {
    nombre: 'Identidad Artificial',
    tipo: 'propio',
    desde: 13,
    dura: 2.95,
    sigue: true,
    resumen: { papel: 'Mi publicación sobre inteligencia artificial.', periodo: 'Desde 2024' },
    detalle: { papel: 'Publicación propia sobre IA', periodo: 'Desde enero de 2024' },
  },
  {
    nombre: 'Galicia Business School',
    tipo: 'empresa',
    desde: 13.5,
    dura: 2.45,
    sigue: true,
    resumen: { papel: 'Gestor de programas. También llevo el soporte de IA e informática.', periodo: 'Desde 2024' },
    detalle: {
      papel: 'Gestor de programas, con el soporte de IA e informática',
      periodo: 'Desde julio de 2024',
    },
  },
];

/** Orden aprobado para la portada, donde no se ven los meses. */
export const ordenPortada = [
  'Grupo ABC',
  'Sociment',
  'Aura CRP',
  'AJE Pontevedra',
  'Galicia Business School',
  'Identidad Artificial',
];
