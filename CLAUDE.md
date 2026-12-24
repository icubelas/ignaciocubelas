# CLAUDE.md — ignaciocubelas.com

Instrucciones para Claude Code en este proyecto.

## Proyecto

Web de marca personal de Ignacio Cubelas. Dominio: `ignaciocubelas.com`.
Objetivo: que quien busque su nombre encuentre quién es, qué hace y qué ha construido.
No es una web de búsqueda de empleo ni de venta de servicios.

## Stack

- **Framework:** Astro 7
- **Estilos:** CSS propio con variables en `src/styles/global.css`; lo de cada página, en su `.astro`. Tailwind v4 sigue instalado, pero no se usa
- **Runtime:** Node 22 + npm (`npm ci` con `package-lock.json`, versiones exactas)
- **Deploy:** Cloudflare Workers (`ignaciocubelas`) con Workers Builds (integración Git de Cloudflare) al hacer push a `main`
- **Tipografía:** Mona Sans variable en todo, servida desde `public/fonts/` con su licencia OFL

## Comandos

```bash
npm ci               # instalar dependencias
npm run dev            # servidor de desarrollo
npm run build        # build de producción
npm run preview      # previsualizar build
```

## Estructura

```
src/
  components/        # componentes Astro reutilizables
  layouts/           # layouts base
  pages/             # rutas: index, sobre, proyectos (con paneles), experiencia, articulos, contacto, legales, 404
  styles/            # variables y piezas comunes
  content/           # trayectoria y artículos
public/              # assets estáticos (paisajes en ria/)
docs/
  superpowers/specs/ # design specs aprobados
  decisions/         # ADRs (architecture decision records)
```

## Diseño

- «La ría»: un paisaje con tres luces (día, niebla y noche) y ventanas de panel encima. Ver ADR 004 y `docs/design-system.md`.
- Paisaje a toda pantalla solo en `/` y `/proyectos/paneles`; el resto lleva una franja y fondo claro.
- Movimiento breve y solo CSS, anulado con `prefers-reduced-motion`.
- Todo ejemplo de panel lleva su aviso visible: «Datos inventados» o «Ejemplo inventado».

## SEO y rendimiento

- Lighthouse ≥ 95 en todas las categorías.
- CWV: LCP < 2.5s, INP < 200ms, CLS < 0.1.
- Schema.org: `Person` y `WebSite` se definen solo en `src/utils/schema.ts` y los emite BaseLayout; las páginas los referencian por `@id`. Detalle en `docs/seo-geo/page-map.md`.
- Enlaces internos con barra final (`/sobre/`).
- Usar skill `modern-web-guidance` antes de implementar cualquier patrón frontend.
- Usar skill `seo-google` para validar una vez live.

## Reglas

- 0 JS innecesario. Astro islands solo cuando sea imprescindible.
- Sin librerías de animación externas.
- Contenido en español. `lang="es"` en todo.
- No añadir sección de servicios ni tarifas.
- Decir siempre que el código de los paneles lo construye la IA (Claude Code y Codex) e Ignacio especifica, prueba y decide.
- No publicar teléfono, dirección, correo personal (salvo en `/privacidad/` y `/aviso-legal/`, por decisión de Ignacio), nombres de bancos, cifras reales ni datos de la red de casa.
- Artículos breves de marca viven aquí en `/articulos` (colección `src/content/articulos/`); IdentidadArtificial (`~/Documents/Proyectos/IdentidadArtificial`) aloja el contenido editorial largo. Ver ADR 002 (enmendado 2026-06-10).
