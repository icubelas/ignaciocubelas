# Pages

Mapa operativo de rutas públicas.

| Ruta | Archivo | Propósito | Contenido principal |
| --- | --- | --- | --- |
| `/` | `src/pages/index.astro` | Quién es Ignacio y qué ha construido | Presentación, quién soy, cuatro paneles, trayectoria, artículos y contacto |
| `/sobre` | `src/pages/sobre.astro` | Quién es hoy, en primera persona | Ficha, trabajo, uso de la IA y por qué construye sus herramientas |
| `/proyectos` | `src/pages/proyectos/index.astro` | Los dos proyectos en marcha | Paneles e Identidad Artificial |
| `/proyectos/paneles` | `src/pages/proyectos/paneles.astro` | Cómo funciona cada panel | Finanzas, Perfil y CV, Estado, Jornada y cómo se construyeron |
| `/experiencia` | `src/pages/experiencia.astro` | Trayectoria con fechas | Gráfico e historia personal |
| `/articulos` | `src/pages/articulos/index.astro` | Índice de artículos propios | Lista desde `src/content/articulos` |
| `/articulos/[slug]` | `src/pages/articulos/[slug].astro` | Un artículo | Markdown, índice de apartados y artículos vecinos |
| `/contacto` | `src/pages/contacto.astro` | Escribir a Ignacio | Formulario, LinkedIn y GitHub |
| `/aviso-legal`, `/privacidad`, `/cookies` | `src/pages/*.astro` | Textos legales | `noindex`, fuera del mapa del sitio |
| 404 | `src/pages/404.astro` | Dirección inexistente | `noindex`, enlaces a las páginas principales |
| `/api/contact` | `src/pages/api/contact.ts` | Envío del formulario | Única ruta de servidor |

Los enlaces internos llevan barra final (`/sobre/`), que es como sirve las páginas
Cloudflare; sin ella hay una redirección en cada salto.

## Regla de actualización

Cuando se añada, elimine o cambie una ruta:

1. Actualizar esta tabla.
2. Revisar `src/components/Nav.astro` si afecta navegación.
3. Revisar `docs/seo-geo/page-map.md`.
4. Revisar `public/llms.txt` si cambia la superficie pública principal.
5. Anotar el cambio en `change-log.md` si afecta arquitectura o posicionamiento.
