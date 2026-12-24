# Entity Profile

Fuente canónica para señales de entidad sobre Ignacio Cubelas.

## Identidad

- Nombre público: Ignacio Cubelas (nombre de marca); nombre legal: Ignacio Cubelas Fortes
- Dominio principal: `https://ignaciocubelas.com`
- Ubicación: Vigo, Galicia, España
- Idioma principal: español
- Cargo: Gestor de programas en Galicia Business School
- También: editor de Identidad Artificial y creador, con IA, de cuatro paneles propios
- Tono: primera persona, frases cortas y concretas; sin venta de servicios

## Perfiles externos

- LinkedIn: `https://linkedin.com/in/icubelas`
- GitHub: `https://github.com/icubelas`
- Proyecto destacado: `https://identidadartificial.com`

## Temas reconocibles

- Gestión de programas de formación
- Asistentes de IA
- Microsoft 365
- Marketing digital
- Inteligencia artificial aplicada
- Automatización

## Reglas de consistencia

- Usar `Ignacio Cubelas` como nombre de marca (títulos, nav, og:title).
- Usar `Ignacio Cubelas Fortes` (nombre legal) en Schema.org Person (givenName/familyName/alternateName), `/sobre`, páginas legales y llms.txt. Debe leerse en el texto visible de `/sobre`.
- La ficha `Person` se define solo en `src/utils/schema.ts`.
- Decir que el código de los paneles lo construye la IA (Claude Code y Codex) e Ignacio especifica, prueba y decide. No presentarlo como desarrollador ni consultor.
- Mantener `Vigo, Galicia` cuando se mencione ubicación.
- No presentar la web como catálogo de servicios ni página de tarifas.
- IdentidadArtificial debe aparecer como proyecto destacado, no como blog interno
  de esta web.
- En schema `Person`, mantener `sameAs` alineado con perfiles realmente activos.
