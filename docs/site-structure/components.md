# Components

Inventario de componentes compartidos.

| Componente | Archivo | Uso | Notas de mantenimiento |
| --- | --- | --- | --- |
| Base layout | `src/layouts/BaseLayout.astro` | Todas las páginas | Define `lang="es"`, header, navegación, footer y `SeoHead` |
| SEO head | `src/components/SeoHead.astro` | Todas las páginas vía layout | Title, description, canonical, Open Graph y Twitter |
| Navegación | `src/components/Nav.astro` | Header global | Mantener sincronizada con páginas públicas reales |
| Footer | `src/components/Footer.astro` | Footer global | Revisar enlaces externos cuando cambien perfiles |
| Project card | `src/components/ProjectCard.astro` | `/proyectos` | Depende del modelo `Project` en `src/content/projects.ts` |

## Reglas

- No añadir Astro islands ni JavaScript de cliente salvo necesidad clara.
- Si un componente cambia de contrato, actualizar su fuente de datos y este
  inventario.
- Si un componente afecta SEO visible, revisar `docs/seo-geo/`.
- Si un componente afecta navegación, revisar `pages.md` y `public/llms.txt`.
