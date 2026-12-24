# Page Map SEO/GEO

Inventario operativo de URLs públicas. Una URL debe tener una intención primaria
clara y no competir con otra página del sitio. Todas las canónicas llevan barra final.

`Person` y `WebSite` salen en todas las páginas indexables desde
`src/utils/schema.ts`; la tabla recoge solo lo que añade cada una.

| URL | Intención primaria | Título | Schema propio |
| --- | --- | --- | --- |
| `/` | Búsqueda por nombre: quién es Ignacio Cubelas | Ignacio Cubelas: formación e inteligencia artificial, en Vigo | Ninguno |
| `/sobre/` | Quién es y qué hace hoy | Quién es Ignacio Cubelas Fortes | `ProfilePage` |
| `/proyectos/` | Qué ha construido | Proyectos | `CollectionPage` + `ItemList` |
| `/proyectos/paneles/` | Cómo funcionan los cuatro paneles | Cuatro paneles propios en una Raspberry Pi | `WebPage` + `CreativeWork` + `BreadcrumbList` |
| `/experiencia/` | Trayectoria con fechas | Trayectoria | Ninguno |
| `/articulos/` | Índice de artículos propios | Artículos | Ninguno |
| `/articulos/[slug]/` | Pieza editorial concreta | Título del artículo | `BlogPosting` + `BreadcrumbList` |
| `/contacto/` | Escribir a Ignacio | Contacto | `ContactPage` |
| Legales y 404 | Sin intención de búsqueda (`noindex`) | El de cada página | Ninguno |

## Criterios por página nueva

- Definir intención primaria antes de escribir.
- Evitar duplicar intención con una URL existente.
- Añadir título, meta description, canonical y H1.
- Decidir schema solo si representa contenido visible y real.
- Añadir enlace interno desde una página relacionada, con barra final.
- Actualizar `public/llms.txt` solo si la página cambia el resumen del sitio.

## Pendiente fuera del repositorio

- `www.ignaciocubelas.com` responde 200 en vez de redirigir a la dirección sin `www`.
- `lastmod` puede salir igual en todas las páginas si Cloudflare clona el
  repositorio sin historial.
