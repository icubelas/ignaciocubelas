# Changelog

Todos los cambios notables del proyecto se documentan aquí.

Formato: [Keep a Changelog](https://keepachangelog.com/es/1.0.0/).
Versionado: [SemVer](https://semver.org/lang/es/).

## [Unreleased]

### Added
- Inventario vivo de estructura en `docs/site-structure/` (páginas, componentes, modelo de contenido, protocolo de cambios).
- `LICENSE`: licencia dual MIT (código) + © reservado (contenido).

### Changed
- Pulido de páginas clave y unificación del diseño editorial del sitio.

## [0.1.0] - 2026-06-01

### Added
- Indexabilidad completa + GEO para producción.
- Menú de navegación y página de listado `/articulos`.
- Content collection propia para artículos (Astro 6 Content Layer).
- Versión responsive móvil del home y sección Perfil.
- Contenido inicial: perfil en home + primer artículo (n8n) + ruta `/articulos/[slug]`.
- 4 páginas completas (`/sobre`, `/proyectos`, `/experiencia`, `/contacto`).

### Fixed
- 6 incidencias detectadas en code review.
- Bugs técnicos varios en páginas internas.
- Coherencia de numeración de secciones (`/sobre`: 00 → 01).

## [0.0.1] - 2026-05-29

### Added
- Scaffold Astro 6 + Tailwind CSS v4 + adaptador Cloudflare.
- `BaseLayout` con Schema.org `Person` y `SeoHead`; `Nav` y `Footer`.
- Páginas iniciales: home (Hero), `/sobre` (`ProfilePage`), `/proyectos`, `/experiencia`, `/articulos` (`ItemList`), `/contacto`.
- Tokens CSS, tipografías y animaciones globales (scroll-driven + View Transitions).
- Datos de contenido estáticos (proyectos, experiencia, artículos).
- SEO base: title, meta description, Person schema, `robots.txt`, preconnect de fuentes, `og-default.png` (Open Graph / Twitter Card).
- Estructura de documentación: design spec, SEO strategy, deployment, decisiones (ADRs).

### Changed
- Rediseño a estilo editorial: paleta crema/casi-negro, grid asimétrico, tipografía protagonista.

### Security
- Cabeceras CSP, `noreferrer` en enlaces externos, invariantes de JSON-LD documentadas.
- Handlers de hover inline en JS reemplazados por clases CSS `:hover`.
