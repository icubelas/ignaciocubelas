# Page Map SEO/GEO

Inventario operativo de URLs públicas. Una URL debe tener una intención primaria
clara y no competir con otra página del sitio.

| URL | Intención primaria | Título actual | Schema | Estado |
| --- | --- | --- | --- | --- |
| `/` | Entidad y posicionamiento principal: tecnología aplicada, automatización e IA | Tecnología aplicada, automatización e IA | `Person` | Activa |
| `/sobre` | Contexto profesional y credenciales narrativas | Sobre mí | `ProfilePage` + `Person` | Activa |
| `/articulos` | Lecturas destacadas y piezas seleccionadas | Artículos | Pendiente de decisión estable | Revisar |
| `/proyectos` | Demostración pública de criterio y sistemas propios | Proyectos | `ItemList` | Activa |
| `/experiencia` | Trayectoria profesional estructurada | Experiencia | Sin schema específico | Activa |
| `/contacto` | Entrada de conversación cualificada | Contacto | `ContactPage` + `Person` | Activa |
| `/articulos/[slug]` | Pieza editorial concreta | Título del artículo | `Article` + `BreadcrumbList` | Revisar |

## Criterios por página nueva

- Definir intención primaria antes de escribir.
- Evitar duplicar intención con una URL existente.
- Añadir título, meta description, canonical y H1.
- Decidir schema solo si representa contenido visible y real.
- Añadir enlace interno desde una página relacionada.
- Actualizar `public/llms.txt` solo si la página cambia el resumen del sitio.

## Deuda conocida

- `/articulos` contradice parcialmente `docs/decisions/002-no-blog.md`: la ADR dice
  que esta web no aloja blog propio y que solo enlaza piezas relevantes de
  IdentidadArtificial. La implementación mantiene colección y detalle local.
- `src/pages/experiencia.astro` no tiene schema propio. No es urgente; valorar
  `ProfilePage` no aplica porque ya vive en `/sobre`.
