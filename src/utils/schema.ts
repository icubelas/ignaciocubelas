// Persona y sitio se definen solo aquí. BaseLayout los emite en las páginas
// indexables y cada página los referencia por @id.
const SITE = 'https://ignaciocubelas.com';
export const PERSON = { '@id': `${SITE}/#person` };
export const WEBSITE = { '@id': `${SITE}/#website` };

export const baseGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE}/#person`,
      name: 'Ignacio Cubelas',
      alternateName: 'Ignacio Cubelas Fortes',
      givenName: 'Ignacio',
      familyName: 'Cubelas Fortes',
      url: `${SITE}/`,
      description: 'Gestor de programas en Galicia Business School y editor de Identidad Artificial.',
      jobTitle: 'Gestor de programas',
      worksFor: { '@type': 'Organization', name: 'Galicia Business School' },
      address: { '@type': 'PostalAddress', addressLocality: 'Vigo', addressRegion: 'Galicia', addressCountry: 'ES' },
      knowsAbout: ['Gestión de programas de formación', 'Inteligencia artificial aplicada', 'Asistentes de IA', 'Automatización', 'Microsoft 365', 'Marketing digital'],
      sameAs: [
        'https://www.linkedin.com/in/icubelas',
        'https://github.com/icubelas',
        'https://identidadartificial.com/sobre/',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      url: `${SITE}/`,
      name: 'Ignacio Cubelas',
      alternateName: 'ignaciocubelas.com',
      inLanguage: 'es-ES',
      publisher: PERSON,
    },
  ],
};
