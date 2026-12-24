# Design System: «La ría»

Decisión: `docs/decisions/004-la-ria.md`. Las variables viven en
`src/styles/global.css`; esta página las resume.

## Color

| Variable | Valor | Uso |
|---|---|---|
| `--tinta` | `#0a1c28` | Texto, botón principal y bandas oscuras |
| `--tinta2` | `#3d5260` | Texto secundario |
| `--papel` | `#f1f5f7` | Fondo general |
| `--bruma` | `#dde7ec` | Fondo de sección suave |
| `--noche` | `#081823` | Fondo del paisaje de noche |
| `--espuma` | `#e6eef2` | Texto sobre oscuro |
| `--agua` | `#2f6580` | Barras y gráficos |
| `--boya` | `#ff6038` | Acento y dudas. El foco usa `--aro` (tinta sobre claro, blanco sobre oscuro). Encima, texto `--sobre-boya` |
| `--boyat` | `#b93510` | Naranja para texto pequeño (errores) |
| `--ok` | `#0b6b57` | Correcto |

## Paisaje

`public/ria/{dia,niebla,noche}.webp`, con versión `-movil` hasta 860 px. Se usan con
`--dia`, `--niebla` y `--nocheimg`, que cambian solas de archivo. `BaseLayout`
precarga el que se indica en `paisaje`. Los archivos se sirven con caché de un año:
si cambia una imagen, cambia también su nombre.

## Letra

Mona Sans variable (peso 200–900, anchura 75–125 %) en `public/fonts/mona-sans.woff2`.
Títulos a peso 640 y anchura 108 %. Cuerpo a 17–20 px. Texto auxiliar de 13 px como mínimo.
Las portadas de los artículos usan la misma letra, fijada en `scripts/covers/fonts/PortadaRia.ttf`.

## Icono y portadas

`public/favicon.svg` es el sello de la cabecera (`i-isla` en `Simbolos.astro`). `favicon.ico` y
`apple-touch-icon.png` salen de él. Si cambian, sube el número `?v=` en `BaseLayout` y en
`site.webmanifest`. `npm run covers` genera las portadas sobre el paisaje de día.

## Medidas

- Contenido: 1240 px como máximo (`.env`), margen de 40 px (20 en móvil).
- Cortes: 1100 px (dos columnas a una) y 860 px (móvil).
- Zonas pulsables de 44 px de alto como mínimo.

## Movimiento

Respuestas a lo que hace la persona, de 0,12 a 0,35 s, y una entrada breve de las
ventanas de la portada. Todo se anula con `prefers-reduced-motion: reduce`.

## Ejemplos de panel

Cada ventana lleva un aviso visible, «Datos inventados» o «Ejemplo inventado», también
en móvil. El componente `Ventana` lo exige.
