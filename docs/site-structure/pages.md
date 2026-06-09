# Pages

Mapa operativo de rutas públicas.

| Ruta | Archivo | Propósito | Contenido principal | Estado |
| --- | --- | --- | --- | --- |
| `/` | `src/pages/index.astro` | Portada editorial y posicionamiento principal | Hero, lectura destacada, contexto, ideas, contacto | Activa |
| `/sobre` | `src/pages/sobre.astro` | Contexto profesional y forma de trabajar | Trayectoria narrativa, ubicación, conversaciones, enlaces | Activa |
| `/articulos` | `src/pages/articulos/index.astro` | Lecturas y piezas seleccionadas | Listado desde colección local `articulos` | Revisar |
| `/articulos/[slug]` | `src/pages/articulos/[slug].astro` | Detalle de pieza editorial | Markdown desde `src/content/articulos` | Revisar |
| `/proyectos` | `src/pages/proyectos.astro` | Proyecto público destacado | IdentidadArtificial y sistema detrás | Activa |
| `/experiencia` | `src/pages/experiencia.astro` | Trayectoria profesional estructurada | Lista desde `src/content/experience.ts` | Activa |
| `/contacto` | `src/pages/contacto.astro` | Entrada de conversación | Email, LinkedIn, GitHub y contexto de contacto | Activa |

## Deuda estructural

- `/articulos` y `/articulos/[slug]` existen como páginas locales, pero
  `docs/decisions/002-no-blog.md` dice que el blog vive en IdentidadArtificial.
  La próxima decisión debe elegir entre:
  - mantener esta sección como destacados/enlaces externos;
  - aceptar piezas propias locales y actualizar la ADR.

## Regla de actualización

Cuando se añada, elimine o cambie una ruta:

1. Actualizar esta tabla.
2. Revisar `src/components/Nav.astro` si afecta navegación.
3. Revisar `docs/seo-geo/page-map.md`.
4. Revisar `public/llms.txt` si cambia la superficie pública principal.
5. Anotar el cambio en `change-log.md` si afecta arquitectura o posicionamiento.
