# ADR 003 — Diseño Editorial Typographic

**Fecha:** 2026-05-29  
**Estado:** Sustituido por la ADR 004 (2026-12-24)

## Decisión

Dirección estética "Editorial Typographic": tipografía como protagonista absoluta, paleta crema/casi-negro, grid asimétrico, animaciones solo CSS.

## Razones

- Diferenciación fuerte respecto a portfolios tech genéricos
- Newsreader (serif variable; originalmente Fraunces, cambiada en implementación) transmite criterio y personalidad
- Sin gradientes ni sombras → rendimiento CLS mejorado
- Animaciones CSS puras → 0 JS de animación → INP garantizado

## Restricciones

- Sin librerías de animación externas (GSAP, Motion, Framer)
- Sin imágenes decorativas de hero
- Sin esquema dark (intencionado — contrasta con IdentidadArtificial)
