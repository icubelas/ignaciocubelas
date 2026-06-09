# Content Model

Fuentes de contenido y datos usados por la web.

## Datos estáticos

| Fuente | Tipo | Consumidor | Descripción |
| --- | --- | --- | --- |
| `src/content/projects.ts` | TypeScript | `/proyectos`, `ProjectCard` | Proyecto destacado, stack, enlace y bloques explicativos |
| `src/content/experience.ts` | TypeScript | `/experiencia` | Experiencia profesional en orden cronológico inverso |
| `src/content/articulos/*.md` | Astro content collection | `/`, `/articulos`, `/articulos/[slug]` | Piezas editoriales locales |

## Assets públicos

| Archivo | Uso |
| --- | --- |
| `public/og-default.png` | Imagen social por defecto |
| `public/favicon.svg` / `favicon.ico` | Favicon |
| `public/site.webmanifest` | Manifest básico |
| `public/robots.txt` | Reglas de rastreo |
| `public/llms.txt` | Resumen público para buscadores IA y asistentes |
| `public/_headers` | Cabeceras para despliegue |

## Reglas de actualización

- Si cambia el posicionamiento público, actualizar `public/llms.txt`.
- Si cambia un proyecto, actualizar `projects.ts`, `/proyectos`,
  `docs/seo-geo/page-map.md` y este archivo si cambia el modelo.
- Si cambia experiencia, actualizar `experience.ts` y revisar `/sobre` para
  coherencia.
- Si cambia el modelo de artículos, resolver antes la deuda de ADR `002-no-blog`.
