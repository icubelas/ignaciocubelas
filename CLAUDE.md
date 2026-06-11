# CLAUDE.md — ignaciocubelas.com

Instrucciones para Claude Code en este proyecto.

## Proyecto

Web de marca personal de Ignacio Cubelas. Dominio: `ignaciocubelas.com`.
Objetivo dual: empleo asalariado + consultoría. El contenido vende de forma indirecta.

## Stack

- **Framework:** Astro 6
- **Estilos:** Tailwind CSS v4
- **Runtime:** Bun (`~/.bun/bin/bun`)
- **Deploy:** Cloudflare Pages
- **Tipografías:** Newsreader (display) + DM Sans (cuerpo) + JetBrains Mono (mono)

## Comandos

```bash
bun install          # instalar dependencias
bun dev              # servidor de desarrollo
bun run build        # build de producción
bun run preview      # previsualizar build
```

## Estructura

```
src/
  components/        # componentes Astro reutilizables
  layouts/           # layouts base
  pages/             # rutas: index, sobre, proyectos, experiencia, articulos, contacto
  styles/            # tokens CSS, variables globales
  content/           # datos estáticos (proyectos, experiencia)
public/              # assets estáticos
docs/
  superpowers/specs/ # design specs aprobados
  decisions/         # ADRs (architecture decision records)
```

## Diseño

- Paleta crema/casi-negro. Sin gradientes, sin sombras decorativas.
- Grid asimétrico editorial. Tipografía como protagonista.
- Animaciones solo CSS (View Transitions + scroll-driven).
- Ver spec completo: `docs/superpowers/specs/2026-05-29-ignaciocubelas-web-design.md`

## SEO y rendimiento

- Lighthouse ≥ 95 en todas las categorías.
- CWV: LCP < 2.5s, INP < 200ms, CLS < 0.1.
- Schema.org `Person` (BaseLayout, todas las páginas) + `ProfilePage` (/sobre) + `ItemList` (/proyectos).
- Usar skill `modern-web-guidance` antes de implementar cualquier patrón frontend.
- Usar skill `seo-google` para validar una vez live.

## Reglas

- 0 JS innecesario. Astro islands solo cuando sea imprescindible.
- Sin librerías de animación externas.
- Contenido en español. `lang="es"` en todo.
- No añadir sección de servicios ni tarifas.
- Artículos breves de marca viven aquí en `/articulos` (colección `src/content/articulos/`); IdentidadArtificial (`~/Documents/Proyectos/IdentidadArtificial`) aloja el contenido editorial largo. Ver ADR 002 (enmendado 2026-06-10).
