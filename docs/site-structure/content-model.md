# Content Model

Fuentes de contenido y datos usados por la web.

## Datos

| Fuente | Tipo | Consumidor | Descripción |
| --- | --- | --- | --- |
| `src/content/trayectoria.ts` | TypeScript | `Trayectoria` (`/` y `/experiencia`) | Etapas con fechas, tipo, texto resumido y texto con meses |
| `src/content/articulos/*.md` | Astro content collection | `/articulos`, `/articulos/[slug]`, feed | Artículos propios |
| `src/utils/schema.ts` | TypeScript | `BaseLayout` y páginas | Ficha única de la persona y del sitio (Schema.org) |

El resto de textos está en cada página. La portada enlaza los dos artículos a mano:
si se publica otro y debe salir ahí, hay que editar `index.astro`.

## Assets públicos

| Archivo | Uso |
| --- | --- |
| `public/ria/*.webp` | Paisajes, con versión `-movil` |
| `public/fonts/mona-sans.woff2` | Letra de la web, con su licencia en `mona-sans-OFL.txt` |
| `public/og-ria.jpg` | Imagen social por defecto (1200 × 630) |
| `src/assets/panel-moto/*.png` | Capturas del panel de la moto, siempre con datos inventados |
| `public/covers/*.png` | Portadas de los artículos, generadas por `scripts/generate-covers.mjs` |
| `public/favicon.svg` / `favicon.ico` | Favicon |
| `public/site.webmanifest` | Manifest básico |
| `public/robots.txt` | Reglas de rastreo |
| `public/llms.txt` | Resumen público para buscadores IA y asistentes |
| `public/_headers` | Cabeceras para despliegue |

## Reglas de actualización

- Si cambia el posicionamiento público, actualizar `public/llms.txt`.
- Si cambia un proyecto, actualizar `/proyectos` y `docs/seo-geo/page-map.md`.
- Si cambia la trayectoria, actualizar `trayectoria.ts` y revisar `/experiencia` y
  `/sobre` para coherencia.
- Si cambia el cargo, revisar además `src/utils/schema.ts` y `public/llms.txt`.
- Los ejemplos de los paneles son inventados y llevan su aviso visible.
