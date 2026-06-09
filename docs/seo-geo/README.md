# SEO/GEO Operating System

Estructura viva para mantener `ignaciocubelas.com` consistente en buscadores
clásicos y respuestas generativas.

## Archivos

- `page-map.md`: intención, título, descripción, schema y estado por URL.
- `entity-profile.md`: datos canónicos de la entidad Ignacio Cubelas.
- `geo-playbook.md`: reglas para `llms.txt`, AI Search y respuestas generativas.
- `release-checklist.md`: comprobaciones antes de publicar cambios.

## Regla de mantenimiento

Cada nueva página o cambio fuerte de posicionamiento debe actualizar:

1. `page-map.md`
2. `entity-profile.md` si cambia la entidad, perfiles o foco profesional
3. `public/llms.txt` si cambia el resumen público para buscadores IA
4. `release-checklist.md` si aparece una comprobación repetible nueva

La estrategia general vive en `docs/seo-strategy.md`; esta carpeta baja esa
estrategia a inventario operativo.
