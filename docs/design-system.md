# Design System

## Paleta

| Token | Valor | Uso |
|-------|-------|-----|
| `--color-bg` | `#F5F0E8` | Fondo general |
| `--color-text` | `#1A1714` | Texto principal |
| `--color-accent` | `#C8B89A` | Líneas, separadores, detalles |
| `--color-muted` | `#6B6560` | Texto secundario, metadatos |

## Tipografía

| Rol | Familia | Peso | Uso |
|-----|---------|------|-----|
| Display | Newsreader | 700–900 | Titulares H1, H2 |
| Cuerpo | DM Sans | 400, 500 | Párrafos, navegación |
| Mono | JetBrains Mono | 400 | Labels técnicos, fechas, números |

## Escala tipográfica

```
--text-xs:   0.75rem   / 12px
--text-sm:   0.875rem  / 14px
--text-base: 1rem      / 16px
--text-lg:   1.25rem   / 20px
--text-xl:   1.5rem    / 24px
--text-2xl:  2rem      / 32px
--text-3xl:  3rem      / 48px
--text-4xl:  4.5rem    / 72px   ← Hero display
--text-5xl:  6rem      / 96px   ← Hero grande
```

## Espaciado

Basado en múltiplos de 8px. Espaciado generoso entre secciones (80–160px).

## Grid

- Desktop: 12 columnas, contenido en cols 3–12, labels en cols 1–2
- Tablet: 8 columnas, contenido en cols 2–8
- Mobile: 4 columnas, full width

## Animaciones

- `--ease-out-expo`: `cubic-bezier(0.19, 1, 0.22, 1)`
- Duración base: 600ms
- Stagger entre elementos: 80ms
- Trigger: `@starting-style` + scroll-driven animations
