# Site Structure Change Log

Registro manual de cambios estructurales relevantes. No reemplaza Git; resume
decisiones para futuras iteraciones.

## 2026-12-24

- Rediseño «La ría» (ADR 004, sustituye a la 003) en todas las páginas.
- Página nueva: `/proyectos/paneles`. Se añade también una página 404 propia.
- Cambia la intención de la web: explicar quién es Ignacio y qué ha construido, sin
  búsqueda de empleo ni consultoría. Cargo: gestor de programas en Galicia Business School.
- Se retiran el proyecto «Asistente IA en VPS propio» y la mención a Qdrant.
- La ficha `Person` pasa a definirse una sola vez, en `src/utils/schema.ts`.
- El destinatario del formulario sale del código y pasa al secret `CONTACT_TO`.

## 2026-06-09

- Creada estructura `docs/site-structure/` para mantener inventario vivo de la
  web.
- Documentado mapa inicial de páginas, componentes, fuentes de contenido y
  protocolo de actualización.
- Marcada deuda estructural de `/articulos`: existe implementación local, pero
  la ADR aceptada indica que el blog vive en IdentidadArtificial.
