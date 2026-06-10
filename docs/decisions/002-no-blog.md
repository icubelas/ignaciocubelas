# ADR 002 — Artículos propios aquí; IdentidadArtificial para contenido editorial largo

**Fecha:** 2026-05-29
**Enmendado:** 2026-06-10
**Estado:** Enmendado (sustituye a "no blog aquí")

## Decisión (2026-06-10)

Esta web **sí aloja artículos propios** en `/articulos` (colección Astro en `src/content/articulos/`). Reparto de roles:

- **ignaciocubelas.com/articulos** — artículos breves de marca personal: automatización, IA aplicada, casos prácticos. Alimentan SEO y autoridad del dominio propio. Cada artículo cierra con CTA a `/contacto`.
- **IdentidadArtificial** — publicación editorial larga sobre IA. Enlaces cruzados entre ambos sitios (backlinks, fase 2 de seo-strategy).

## Razones de la enmienda

- El dominio propio necesita contenido fresco para posicionar keywords de consultoría (n8n, automatización PYME, IA aplicada); enlazar fuera regala esa autoridad.
- La colección y el flujo de publicación ya existen y funcionan (1 artículo publicado, schema Article + BreadcrumbList).
- El coste de mantener dos destinos editoriales se gestiona por tipo de pieza, no por exclusividad.

## Decisión original (2026-05-29, superada)

Esta web no tenía blog propio; los artículos se publicaban en IdentidadArtificial y `/articulos` solo enlazaba.
