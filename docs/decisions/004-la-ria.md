# ADR 004 — Diseño «La ría»

**Fecha:** 2026-12-24

**Estado:** Aceptado
**Sustituye a:** ADR 003 (Diseño Editorial Typographic), eliminada; está en el historial de Git

## Decisión

La web se organiza alrededor de un paisaje de ría generado por código, con tres
luces (día, niebla y noche). Sobre él se enseñan ventanas de los paneles propios,
siempre con datos inventados y avisados. Letra única: Mona Sans.

## Razones

- La web debe explicar quién es Ignacio, qué hace y qué ha construido. No busca
  empleo ni vende servicios.
- El paisaje sitúa a la persona; las ventanas enseñan los paneles sin exigir
  saber de informática.
- Se descartó «La maqueta» (objetos en 3D) porque llamaba más la atención que la
  persona, y mezclar ambas porque los estilos chocan.

## Consecuencias

- Hay imágenes de fondo y degradados, que la ADR 003 excluía. Se compensa con una
  versión pequeña para móvil y precarga solo del paisaje que se ve al entrar.
- Paisaje a toda pantalla solo en `/` y `/proyectos/paneles`. El resto lleva una
  franja y fondo claro.
- `/proyectos/paneles` es una página nueva.
- El CSS es propio, con variables. Se deja de importar Tailwind; la dependencia
  se retiró el mismo día.

## Restricciones

- Sin librerías de animación. Movimiento breve, anulado con
  `prefers-reduced-motion`.
- JavaScript solo para cerrar el menú móvil, la demostración del extracto y los
  avisos del formulario. Sin él, todo se lee.
- Sin modo oscuro.
