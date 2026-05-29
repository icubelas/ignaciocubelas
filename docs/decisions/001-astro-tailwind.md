# ADR 001 — Astro + Tailwind CSS

**Fecha:** 2026-05-29  
**Estado:** Aceptado

## Decisión

Usar Astro 6 como framework y Tailwind CSS v4 para estilos.

## Razones

- Astro genera 0 JS por defecto → INP < 200ms garantizado
- Consistencia con IdentidadArtificial (mismo stack)
- Cloudflare Pages adapter oficial disponible
- Tailwind v4 CSS-first, sin config JS
