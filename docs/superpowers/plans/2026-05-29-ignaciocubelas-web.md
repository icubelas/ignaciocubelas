# ignaciocubelas.com — Implementation Plan

> Documento histórico: el objetivo, los textos y el diseño ya no son vigentes. Ver `docs/decisions/004-la-ria.md`.

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build ignaciocubelas.com — personal brand site with 6 pages (Hero, Sobre, Proyectos, Experiencia, Artículos, Contacto), editorial typographic design, SEO-first, CWV-optimized.

**Architecture:** Astro 6 MPA, zero client JS by default, CSS-only animations via scroll-driven animations + cross-document View Transitions API. Schema.org Person entity baked into base layout.

**Tech Stack:** Astro 6.4.2 · Tailwind CSS v4 · @astrojs/cloudflare · @astrojs/sitemap · Fraunces + DM Sans (Google Fonts) · JetBrains Mono

---

## Estado de partida

Scaffold ya completado. Estructura de docs completa. Archivos existentes relevantes:
- `astro.config.mjs` — Tailwind + Cloudflare + sitemap + `site: 'https://ignaciocubelas.com'`
- `src/pages/index.astro` — página vacía del scaffold
- `src/styles/global.css` — vacío (generado por Tailwind integration)
- `docs/design-system.md` — tokens y tipografía de referencia
- `docs/superpowers/specs/2026-05-29-ignaciocubelas-web-design.md` — spec completo

---

## File Structure

```
src/
  layouts/
    BaseLayout.astro          ← HTML shell, meta SEO, Schema.org Person, fuentes
  components/
    Nav.astro                 ← navegación vertical desktop / horizontal mobile
    Footer.astro              ← links sociales, copyright
    SeoHead.astro             ← meta og, twitter, canonical por página
    ProjectCard.astro         ← tarjeta de proyecto con hover reveal
    ArticleCard.astro         ← enlace externo a IdentidadArtificial
  pages/
    index.astro               ← Hero + resumen secciones
    sobre.astro               ← Bio extendida
    proyectos.astro           ← Portfolio
    experiencia.astro         ← CV
    articulos.astro           ← Links a IdentidadArtificial
    contacto.astro            ← Formulario + canales
  styles/
    global.css                ← tokens CSS, fuentes, animaciones, view transitions
  content/
    projects.ts               ← datos de proyectos (TypeScript)
    experience.ts             ← datos de experiencia
    articles.ts               ← artículos destacados con URL externa
```

---

## Task 1: CSS Tokens, fuentes y animaciones globales

**Files:**
- Modify: `src/styles/global.css`

- [ ] **Step 1: Escribir global.css con tokens, fuentes y patrones modern-web-guidance**

```css
/* src/styles/global.css */
@import "tailwindcss";

/* ── Fuentes ── */
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,700;0,9..144,900;1,9..144,400&family=DM+Sans:wght@400;500&family=JetBrains+Mono:wght@400&display=swap');

/* ── Tokens ── */
:root {
  --color-bg:     #F5F0E8;
  --color-text:   #1A1714;
  --color-accent: #C8B89A;
  --color-muted:  #6B6560;

  --font-display: 'Fraunces', Georgia, serif;
  --font-body:    'DM Sans', system-ui, sans-serif;
  --font-mono:    'JetBrains Mono', monospace;

  --ease-out-expo: cubic-bezier(0.19, 1, 0.22, 1);
}

/* ── Base ── */
html { background: var(--color-bg); color: var(--color-text); font-family: var(--font-body); }

/* font-size-adjust para CLS estable durante font-swap (modern-web-guidance: visually-stable-font-fallbacks) */
body { font-size-adjust: from-font; }

/* ── View Transitions — cross-document (modern-web-guidance: cross-document-transitions) ── */
@media (prefers-reduced-motion: no-preference) {
  @view-transition {
    navigation: auto;
  }
  ::view-transition-old(root) {
    animation: 300ms var(--ease-out-expo) both fade-out;
  }
  ::view-transition-new(root) {
    animation: 300ms var(--ease-out-expo) both fade-in;
  }
}

@keyframes fade-out { to   { opacity: 0; } }
@keyframes fade-in  { from { opacity: 0; } }

/* ── Scroll-entry reveal (modern-web-guidance: scroll-entry-exit-effects) ── */
@media (prefers-reduced-motion: no-preference) {
  @supports ((animation-timeline: view()) and (animation-range: entry)) {
    @keyframes reveal-up {
      from { opacity: 0; transform: translateY(2rem); }
    }
    .reveal {
      animation: reveal-up 600ms var(--ease-out-expo) backwards;
      animation-timeline: view();
      animation-range: entry 0% entry 40%;
    }
    /* stagger para listas */
    .reveal-list > * {
      animation: reveal-up 600ms var(--ease-out-expo) backwards;
      animation-timeline: view();
      animation-range: entry 0% entry 40%;
    }
    .reveal-list > *:nth-child(2) { animation-delay: 80ms; }
    .reveal-list > *:nth-child(3) { animation-delay: 160ms; }
    .reveal-list > *:nth-child(4) { animation-delay: 240ms; }
  }
}

/* Fallback IntersectionObserver para Firefox (sin scroll-driven animations) */
/* Se activa vía JS inline en BaseLayout cuando @supports falla */
.reveal.is-visible,
.reveal-list > *.is-visible {
  opacity: 1;
  transform: none;
  transition: opacity 600ms var(--ease-out-expo), transform 600ms var(--ease-out-expo);
}
.reveal:not(.is-visible),
.reveal-list > *:not(.is-visible) {
  opacity: 0;
  transform: translateY(2rem);
}
/* Ocultar fallback si scroll-driven está soportado */
@supports ((animation-timeline: view()) and (animation-range: entry)) {
  .reveal, .reveal-list > * { opacity: revert; transform: revert; transition: none; }
}
```

- [ ] **Step 2: Verificar build sin errores**

```bash
cd ~/Documents/Proyectos/IgnacioCubelas && bun run build 2>&1 | tail -5
```
Expected: `✓ Completed` sin errores.

- [ ] **Step 3: Commit**

```bash
git add src/styles/global.css
git commit -m "feat: CSS tokens, fuentes y animaciones globales (scroll-driven + view transitions)"
```

---

## Task 2: BaseLayout + SeoHead

**Files:**
- Create: `src/layouts/BaseLayout.astro`
- Create: `src/components/SeoHead.astro`

- [ ] **Step 1: Crear SeoHead.astro**

```astro
---
// src/components/SeoHead.astro
interface Props {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
}
const {
  title,
  description,
  canonical = Astro.url.href,
  ogImage = '/og-default.png',
} = Astro.props;
const siteName = 'Ignacio Cubelas';
---
<title>{title} — {siteName}</title>
<meta name="description" content={description} />
<link rel="canonical" href={canonical} />
<!-- Open Graph -->
<meta property="og:type" content="website" />
<meta property="og:url" content={canonical} />
<meta property="og:title" content={`${title} — ${siteName}`} />
<meta property="og:description" content={description} />
<meta property="og:image" content={new URL(ogImage, Astro.site).href} />
<!-- Twitter -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content={`${title} — ${siteName}`} />
<meta name="twitter:description" content={description} />
<meta name="twitter:image" content={new URL(ogImage, Astro.site).href} />
```

- [ ] **Step 2: Crear BaseLayout.astro con Schema.org Person**

```astro
---
// src/layouts/BaseLayout.astro
import '../styles/global.css';
import SeoHead from '../components/SeoHead.astro';
import Nav from '../components/Nav.astro';
import Footer from '../components/Footer.astro';

interface Props {
  title: string;
  description: string;
  canonical?: string;
}
const { title, description, canonical } = Astro.props;

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Ignacio Cubelas",
  "url": "https://ignaciocubelas.com",
  "sameAs": [
    "https://linkedin.com/in/icubelas",
    "https://github.com/iCBCreate"
  ],
  "jobTitle": "Consultor en tecnología, automatización e IA",
  "knowsAbout": ["Inteligencia Artificial", "Automatización", "Python", "Astro", "LLMs"]
};
---
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <!-- Preload fuentes críticas para LCP -->
    <link rel="preload" as="style"
      href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,700;0,9..144,900&family=DM+Sans:wght@400;500&display=swap" />
    <SeoHead {title} {description} {canonical} />
    <script type="application/ld+json" set:html={JSON.stringify(personSchema)} />
    <!-- Fallback reveal para Firefox (sin scroll-driven animations) -->
    <script>
      if (!CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) {
        const observer = new IntersectionObserver(
          (entries) => {
            for (const e of entries) {
              if (e.isIntersecting) { e.target.classList.add('is-visible'); observer.unobserve(e.target); }
            }
          },
          { threshold: 0.1 }
        );
        document.querySelectorAll('.reveal, .reveal-list > *').forEach(el => observer.observe(el));
      }
    </script>
  </head>
  <body>
    <Nav />
    <main>
      <slot />
    </main>
    <Footer />
  </body>
</html>
```

- [ ] **Step 3: Build para verificar**

```bash
bun run build 2>&1 | tail -5
```
Expected: `✓ Completed` — ignorar warning de Nav/Footer (aún no existen).

- [ ] **Step 4: Commit**

```bash
git add src/layouts/BaseLayout.astro src/components/SeoHead.astro
git commit -m "feat: BaseLayout con Schema.org Person y SeoHead"
```

---

## Task 3: Nav y Footer

**Files:**
- Create: `src/components/Nav.astro`
- Create: `src/components/Footer.astro`

- [ ] **Step 1: Crear Nav.astro**

```astro
---
// src/components/Nav.astro
const links = [
  { href: '/',            label: 'Inicio' },
  { href: '/sobre',       label: 'Sobre mí' },
  { href: '/proyectos',   label: 'Proyectos' },
  { href: '/experiencia', label: 'Experiencia' },
  { href: '/articulos',   label: 'Artículos' },
  { href: '/contacto',    label: 'Contacto' },
];
const current = Astro.url.pathname;
---
<nav aria-label="Navegación principal"
     style="font-family: var(--font-body); color: var(--color-muted);">
  <ul style="list-style:none; padding:0; margin:0; display:flex; flex-direction:column; gap:0.75rem;">
    {links.map(({ href, label }) => (
      <li>
        <a href={href}
           aria-current={current === href ? 'page' : undefined}
           style={`
             color: ${current === href ? 'var(--color-text)' : 'var(--color-muted)'};
             text-decoration: none;
             font-size: 0.875rem;
             letter-spacing: 0.05em;
             text-transform: uppercase;
             transition: color 200ms;
           `}>
          {label}
        </a>
      </li>
    ))}
  </ul>
</nav>
```

- [ ] **Step 2: Crear Footer.astro**

```astro
---
// src/components/Footer.astro
const year = new Date().getFullYear();
---
<footer style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--color-muted); padding: 3rem 0 2rem; border-top: 1px solid var(--color-accent);">
  <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
    <span>© {year} Ignacio Cubelas</span>
    <ul style="list-style:none; padding:0; margin:0; display:flex; gap:1.5rem;">
      <li><a href="https://linkedin.com/in/icubelas" target="_blank" rel="noopener"
             style="color:var(--color-muted); text-decoration:none;">LinkedIn</a></li>
      <li><a href="https://github.com/iCBCreate" target="_blank" rel="noopener"
             style="color:var(--color-muted); text-decoration:none;">GitHub</a></li>
    </ul>
  </div>
</footer>
```

- [ ] **Step 3: Build**

```bash
bun run build 2>&1 | tail -5
```
Expected: `✓ Completed`

- [ ] **Step 4: Commit**

```bash
git add src/components/Nav.astro src/components/Footer.astro
git commit -m "feat: Nav y Footer"
```

---

## Task 4: Datos de contenido (TypeScript)

**Files:**
- Create: `src/content/projects.ts`
- Create: `src/content/experience.ts`
- Create: `src/content/articles.ts`

- [ ] **Step 1: Crear projects.ts**

```typescript
// src/content/projects.ts
export interface Project {
  name: string;
  description: string;
  stack: string[];
  url?: string;
  period: string;
}

export const projects: Project[] = [
  {
    name: 'CuentasKlaras',
    description: 'Flask app que ingiere extractos bancarios en formato XLS y genera informes HTML de categorización de gastos. Pipeline de 4 pasos: importación, categorización, merchant matching y reporte.',
    stack: ['Python', 'Flask', 'openpyxl', 'HTML'],
    period: '2024–presente',
  },
  {
    name: 'IdentidadArtificial',
    description: 'Blog sobre sistemas editoriales con IA generativa. Construido con Astro 6, MDX, sistema de memoria editorial, búsqueda semántica con Qdrant y generación dinámica de OG images.',
    stack: ['Astro', 'TypeScript', 'MDX', 'Qdrant', 'Cloudflare'],
    url: 'https://identidadartificial.com',
    period: '2024–presente',
  },
  {
    name: 'SCITP',
    description: 'Motor de categorización automática de transacciones bancarias. Matching de merchants, reglas configurables y pipeline de normalización de datos.',
    stack: ['Python'],
    period: '2024–presente',
  },
];
```

- [ ] **Step 2: Crear experience.ts**

```typescript
// src/content/experience.ts
export interface Experience {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

export const experience: Experience[] = [
  {
    role: 'Placeholder — añadir experiencia real',
    company: 'Empresa',
    period: '20XX–presente',
    bullets: [
      'Logro concreto 1',
      'Logro concreto 2',
    ],
  },
];
```

- [ ] **Step 3: Crear articles.ts**

```typescript
// src/content/articles.ts
export interface Article {
  title: string;
  description: string;
  url: string;
  date: string;
}

export const articles: Article[] = [
  {
    title: 'Placeholder — añadir artículos destacados de IdentidadArtificial',
    description: 'Descripción del artículo.',
    url: 'https://identidadartificial.com',
    date: '2025-01',
  },
];
```

- [ ] **Step 4: Build**

```bash
bun run build 2>&1 | tail -5
```

- [ ] **Step 5: Commit**

```bash
git add src/content/
git commit -m "feat: datos de contenido (proyectos, experiencia, artículos)"
```

---

## Task 5: Homepage (Hero)

**Files:**
- Modify: `src/pages/index.astro`
- Create: `src/components/ProjectCard.astro`

- [ ] **Step 1: Crear ProjectCard.astro**

```astro
---
// src/components/ProjectCard.astro
import type { Project } from '../content/projects';
interface Props { project: Project; }
const { project } = Astro.props;
---
<article class="reveal" style="
  border-top: 1px solid var(--color-accent);
  padding: 2rem 0;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 1rem;
  align-items: start;
">
  <div>
    <h3 style="font-family: var(--font-display); font-size: 1.5rem; font-weight: 700; margin: 0 0 0.5rem;">{project.name}</h3>
    <p style="color: var(--color-muted); margin: 0 0 1rem; line-height: 1.6;">{project.description}</p>
    <ul style="list-style:none; padding:0; margin:0; display:flex; flex-wrap:wrap; gap:0.5rem;">
      {project.stack.map(s => (
        <li style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--color-muted); border: 1px solid var(--color-accent); padding: 0.25rem 0.5rem;">{s}</li>
      ))}
    </ul>
  </div>
  <span style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--color-muted); white-space: nowrap;">{project.period}</span>
</article>
```

- [ ] **Step 2: Escribir index.astro**

```astro
---
// src/pages/index.astro
import BaseLayout from '../layouts/BaseLayout.astro';
import ProjectCard from '../components/ProjectCard.astro';
import { projects } from '../content/projects';
---
<BaseLayout
  title="Ignacio Cubelas"
  description="Tecnología, automatización e inteligencia artificial. Consultor y desarrollador senior disponible para proyectos y posiciones tech.">

  <!-- Hero -->
  <section style="
    min-height: 90vh;
    display: grid;
    grid-template-columns: 2fr 10fr;
    gap: 2rem;
    align-items: center;
    padding: 6rem 4rem 4rem;
    max-width: 1200px;
    margin: 0 auto;
  ">
    <div style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--color-muted); writing-mode: vertical-rl; transform: rotate(180deg);">
      ignaciocubelas.com
    </div>
    <div>
      <h1 style="font-family: var(--font-display); font-size: clamp(3rem, 8vw, 6rem); font-weight: 900; line-height: 0.95; margin: 0 0 2rem; letter-spacing: -0.02em;">
        Ignacio<br />Cubelas
      </h1>
      <p style="font-size: clamp(1rem, 2vw, 1.25rem); color: var(--color-muted); max-width: 40ch; line-height: 1.5; margin: 0 0 1rem;">
        Tecnología, automatización e inteligencia artificial.
      </p>
      <p style="font-size: clamp(1rem, 2vw, 1.25rem); color: var(--color-text); max-width: 40ch; line-height: 1.5; margin: 0 0 3rem;">
        Construyo sistemas que piensan, herramientas que funcionan.
      </p>
      <div style="display:flex; gap:1.5rem; flex-wrap:wrap;">
        <a href="/contacto" style="
          font-family: var(--font-mono); font-size: 0.875rem;
          border: 1px solid var(--color-text); padding: 0.75rem 1.5rem;
          text-decoration: none; color: var(--color-text);
          transition: background 200ms, color 200ms;
        " onmouseover="this.style.background='var(--color-text)';this.style.color='var(--color-bg)'"
           onmouseout="this.style.background='transparent';this.style.color='var(--color-text)'">
          Contactar
        </a>
        <a href="/proyectos" style="
          font-family: var(--font-mono); font-size: 0.875rem;
          padding: 0.75rem 0; text-decoration: none;
          color: var(--color-muted); border-bottom: 1px solid var(--color-accent);
        ">
          Ver proyectos →
        </a>
      </div>
    </div>
  </section>

  <!-- Proyectos destacados -->
  <section style="max-width: 1200px; margin: 0 auto; padding: 4rem;">
    <h2 class="reveal" style="font-family: var(--font-mono); font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--color-muted); margin: 0 0 3rem;">
      Proyectos seleccionados
    </h2>
    <div class="reveal-list">
      {projects.map(project => <ProjectCard {project} />)}
    </div>
  </section>

</BaseLayout>
```

- [ ] **Step 3: Build**

```bash
bun run build 2>&1 | tail -5
```

- [ ] **Step 4: Dev server — verificar visualmente**

```bash
bun dev
# Abrir http://localhost:4321
```
Verificar: título Fraunces visible, tokens de color aplicados, nav presente.

- [ ] **Step 5: Commit**

```bash
git add src/pages/index.astro src/components/ProjectCard.astro
git commit -m "feat: homepage Hero + proyectos destacados"
```

---

## Task 6: Página /sobre

**Files:**
- Create: `src/pages/sobre.astro`

- [ ] **Step 1: Crear sobre.astro**

```astro
---
// src/pages/sobre.astro
import BaseLayout from '../layouts/BaseLayout.astro';

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "mainEntity": {
    "@type": "Person",
    "name": "Ignacio Cubelas",
    "description": "Trabajo en la intersección entre tecnología, contenido y automatización.",
    "url": "https://ignaciocubelas.com/sobre"
  }
};
---
<BaseLayout
  title="Sobre mí"
  description="Trabajo en la intersección entre tecnología, contenido y automatización. Experto en IA, automatización y desarrollo.">

  <script type="application/ld+json" set:html={JSON.stringify(profileSchema)} />

  <article style="max-width: 1200px; margin: 0 auto; padding: 8rem 4rem;">
    <div style="display: grid; grid-template-columns: 2fr 8fr; gap: 4rem; align-items: start;">
      <aside style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--color-muted); padding-top: 0.5rem;">
        <span>Sobre mí</span>
      </aside>
      <div>
        <h1 class="reveal" style="font-family: var(--font-display); font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 700; margin: 0 0 3rem; line-height: 1.1;">
          Trabajo en la intersección entre tecnología, contenido y automatización.
        </h1>
        <div class="reveal" style="color: var(--color-muted); line-height: 1.8; font-size: 1.125rem; max-width: 55ch;">
          <p>He construido pipelines de datos, motores de categorización, sistemas editoriales con IA y herramientas financieras. Me interesa que las máquinas hagan el trabajo tedioso para que las personas puedan hacer el trabajo que importa.</p>
          <p style="margin-top: 1.5rem;">Disponible para proyectos de consultoría y posiciones senior en equipos tech.</p>
        </div>
        <div class="reveal" style="margin-top: 3rem; display: flex; gap: 2rem; font-family: var(--font-mono); font-size: 0.875rem;">
          <a href="https://linkedin.com/in/icubelas" target="_blank" rel="noopener"
             style="color: var(--color-text); text-decoration: none; border-bottom: 1px solid var(--color-accent);">LinkedIn</a>
          <a href="https://github.com/iCBCreate" target="_blank" rel="noopener"
             style="color: var(--color-text); text-decoration: none; border-bottom: 1px solid var(--color-accent);">GitHub</a>
          <a href="/contacto"
             style="color: var(--color-text); text-decoration: none; border-bottom: 1px solid var(--color-accent);">Contactar</a>
        </div>
      </div>
    </div>
  </article>
</BaseLayout>
```

- [ ] **Step 2: Build + verificar**

```bash
bun run build 2>&1 | tail -5
```

- [ ] **Step 3: Commit**

```bash
git add src/pages/sobre.astro
git commit -m "feat: página /sobre con ProfilePage schema"
```

---

## Task 7: Páginas /proyectos, /experiencia, /articulos

**Files:**
- Create: `src/pages/proyectos.astro`
- Create: `src/pages/experiencia.astro`
- Create: `src/pages/articulos.astro`
- Create: `src/components/ArticleCard.astro`

- [ ] **Step 1: Crear proyectos.astro**

```astro
---
// src/pages/proyectos.astro
import BaseLayout from '../layouts/BaseLayout.astro';
import ProjectCard from '../components/ProjectCard.astro';
import { projects } from '../content/projects';

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "Proyectos de Ignacio Cubelas",
  "itemListElement": projects.map((p, i) => ({
    "@type": "ListItem",
    "position": i + 1,
    "name": p.name,
    "description": p.description,
  }))
};
---
<BaseLayout title="Proyectos" description="Proyectos de IA, automatización y desarrollo web de Ignacio Cubelas.">
  <script type="application/ld+json" set:html={JSON.stringify(itemListSchema)} />
  <section style="max-width: 1200px; margin: 0 auto; padding: 8rem 4rem;">
    <div style="display: grid; grid-template-columns: 2fr 8fr; gap: 4rem;">
      <aside style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--color-muted);">Proyectos</aside>
      <div>
        <h1 class="reveal" style="font-family: var(--font-display); font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 700; margin: 0 0 4rem; line-height: 1.1;">
          Lo que he construido.
        </h1>
        <div class="reveal-list">
          {projects.map(project => <ProjectCard {project} />)}
        </div>
      </div>
    </div>
  </section>
</BaseLayout>
```

- [ ] **Step 2: Crear experiencia.astro**

```astro
---
// src/pages/experiencia.astro
import BaseLayout from '../layouts/BaseLayout.astro';
import { experience } from '../content/experience';
---
<BaseLayout title="Experiencia" description="Trayectoria profesional de Ignacio Cubelas.">
  <section style="max-width: 1200px; margin: 0 auto; padding: 8rem 4rem;">
    <div style="display: grid; grid-template-columns: 2fr 8fr; gap: 4rem;">
      <aside style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--color-muted);">Experiencia</aside>
      <div>
        <h1 class="reveal" style="font-family: var(--font-display); font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 700; margin: 0 0 4rem; line-height: 1.1;">
          Trayectoria.
        </h1>
        <div class="reveal-list">
          {experience.map(e => (
            <article style="border-top: 1px solid var(--color-accent); padding: 2rem 0;">
              <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; flex-wrap: wrap; margin-bottom: 1rem;">
                <div>
                  <h2 style="font-family: var(--font-display); font-size: 1.25rem; font-weight: 700; margin: 0;">{e.role}</h2>
                  <span style="font-family: var(--font-mono); font-size: 0.875rem; color: var(--color-muted);">{e.company}</span>
                </div>
                <span style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--color-muted); white-space: nowrap;">{e.period}</span>
              </div>
              <ul style="margin: 0; padding-left: 1rem; color: var(--color-muted); line-height: 1.7;">
                {e.bullets.map(b => <li>{b}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </div>
  </section>
</BaseLayout>
```

- [ ] **Step 3: Crear ArticleCard.astro**

```astro
---
// src/components/ArticleCard.astro
import type { Article } from '../content/articles';
interface Props { article: Article; }
const { article } = Astro.props;
---
<article style="border-top: 1px solid var(--color-accent); padding: 2rem 0; display: grid; grid-template-columns: 1fr auto; gap: 1rem; align-items: start;">
  <div>
    <a href={article.url} target="_blank" rel="noopener"
       style="font-family: var(--font-display); font-size: 1.25rem; font-weight: 700; color: var(--color-text); text-decoration: none; border-bottom: 1px solid transparent; transition: border-color 200ms;"
       onmouseover="this.style.borderColor='var(--color-accent)'"
       onmouseout="this.style.borderColor='transparent'">
      {article.title} ↗
    </a>
    <p style="color: var(--color-muted); margin: 0.5rem 0 0; line-height: 1.6;">{article.description}</p>
  </div>
  <span style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--color-muted); white-space: nowrap;">{article.date}</span>
</article>
```

- [ ] **Step 4: Crear articulos.astro**

```astro
---
// src/pages/articulos.astro
import BaseLayout from '../layouts/BaseLayout.astro';
import ArticleCard from '../components/ArticleCard.astro';
import { articles } from '../content/articles';
---
<BaseLayout title="Artículos" description="Artículos seleccionados de Ignacio Cubelas sobre IA editorial, automatización y tecnología.">
  <section style="max-width: 1200px; margin: 0 auto; padding: 8rem 4rem;">
    <div style="display: grid; grid-template-columns: 2fr 8fr; gap: 4rem;">
      <aside style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--color-muted);">Artículos</aside>
      <div>
        <h1 class="reveal" style="font-family: var(--font-display); font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 700; margin: 0 0 1rem; line-height: 1.1;">
          Escritura.
        </h1>
        <p class="reveal" style="color: var(--color-muted); margin: 0 0 4rem; font-size: 1rem;">
          Publicado en <a href="https://identidadartificial.com" target="_blank" rel="noopener"
            style="color: var(--color-text); text-decoration: none; border-bottom: 1px solid var(--color-accent);">IdentidadArtificial</a>
        </p>
        <div class="reveal-list">
          {articles.map(article => <ArticleCard {article} />)}
        </div>
      </div>
    </div>
  </section>
</BaseLayout>
```

- [ ] **Step 5: Build**

```bash
bun run build 2>&1 | tail -5
```

- [ ] **Step 6: Commit**

```bash
git add src/pages/proyectos.astro src/pages/experiencia.astro src/pages/articulos.astro src/components/ArticleCard.astro
git commit -m "feat: páginas proyectos, experiencia y artículos con schema ItemList"
```

---

## Task 8: Página /contacto

**Files:**
- Create: `src/pages/contacto.astro`

- [ ] **Step 1: Crear contacto.astro**

```astro
---
// src/pages/contacto.astro
import BaseLayout from '../layouts/BaseLayout.astro';
---
<BaseLayout title="Contacto" description="Contactar con Ignacio Cubelas para proyectos de consultoría o posiciones senior en tecnología e IA.">
  <section style="max-width: 1200px; margin: 0 auto; padding: 8rem 4rem; min-height: 80vh; display: flex; flex-direction: column; justify-content: center;">
    <div style="display: grid; grid-template-columns: 2fr 8fr; gap: 4rem; align-items: start;">
      <aside style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--color-muted);">Contacto</aside>
      <div>
        <h1 class="reveal" style="font-family: var(--font-display); font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 700; margin: 0 0 3rem; line-height: 1.1;">
          Hablemos.
        </h1>
        <div class="reveal" style="color: var(--color-muted); line-height: 1.8; font-size: 1.125rem; margin-bottom: 3rem; max-width: 50ch;">
          <p>Disponible para consultoría en automatización e IA, y para posiciones senior en equipos tech.</p>
        </div>
        <ul class="reveal-list" style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 1.5rem;">
          <li>
            <a href="mailto:[correo retirado]"
               style="font-family: var(--font-display); font-size: 1.5rem; font-weight: 700; color: var(--color-text); text-decoration: none; border-bottom: 2px solid var(--color-accent); padding-bottom: 0.25rem;">
              [correo retirado]
            </a>
          </li>
          <li>
            <a href="https://linkedin.com/in/icubelas" target="_blank" rel="noopener"
               style="font-family: var(--font-mono); font-size: 1rem; color: var(--color-muted); text-decoration: none; border-bottom: 1px solid transparent; transition: border-color 200ms;"
               onmouseover="this.style.borderColor='var(--color-accent)'"
               onmouseout="this.style.borderColor='transparent'">
              linkedin.com/in/icubelas ↗
            </a>
          </li>
          <li>
            <a href="https://github.com/iCBCreate" target="_blank" rel="noopener"
               style="font-family: var(--font-mono); font-size: 1rem; color: var(--color-muted); text-decoration: none; border-bottom: 1px solid transparent; transition: border-color 200ms;"
               onmouseover="this.style.borderColor='var(--color-accent)'"
               onmouseout="this.style.borderColor='transparent'">
              github.com/iCBCreate ↗
            </a>
          </li>
        </ul>
      </div>
    </div>
  </section>
</BaseLayout>
```

- [ ] **Step 2: Build final + verificar todas las páginas**

```bash
bun run build 2>&1
```
Expected: 6 páginas built, sitemap generado, sin warnings de schema.

- [ ] **Step 3: Dev server — revisar todas las rutas**

```bash
bun dev
```
Verificar: `/`, `/sobre`, `/proyectos`, `/experiencia`, `/articulos`, `/contacto`

- [ ] **Step 4: Commit**

```bash
git add src/pages/contacto.astro
git commit -m "feat: página /contacto"
```

---

## Task 9: Layout responsivo y nav mobile

**Files:**
- Modify: `src/layouts/BaseLayout.astro`
- Modify: `src/components/Nav.astro`

- [ ] **Step 1: Actualizar BaseLayout con grid principal**

Añadir en `<body>` de `BaseLayout.astro`, envolviendo `<Nav />` y `<main>`:

```astro
<div style="
  display: grid;
  grid-template-columns: 200px 1fr;
  min-height: 100vh;
  @media (max-width: 768px) { grid-template-columns: 1fr; }
">
  <aside style="
    position: sticky; top: 0; height: 100vh;
    padding: 3rem 2rem;
    border-right: 1px solid var(--color-accent);
    display: flex; flex-direction: column;
  ">
    <a href="/" style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--color-muted); text-decoration: none; margin-bottom: 3rem; display: block;">IC</a>
    <Nav />
  </aside>
  <div>
    <main><slot /></main>
    <Footer />
  </div>
</div>
```

Nota: Tailwind v4 usa CSS-first. Las media queries dentro de `style=""` en Astro no funcionan — usar clase CSS en `global.css` para el grid responsivo.

- [ ] **Step 2: Añadir responsivo en global.css**

```css
/* Responsive layout */
.site-grid {
  display: grid;
  grid-template-columns: 200px 1fr;
  min-height: 100vh;
}
.site-sidebar {
  position: sticky;
  top: 0;
  height: 100vh;
  padding: 3rem 2rem;
  border-right: 1px solid var(--color-accent);
  display: flex;
  flex-direction: column;
}
@media (max-width: 768px) {
  .site-grid { grid-template-columns: 1fr; }
  .site-sidebar {
    position: static;
    height: auto;
    border-right: none;
    border-bottom: 1px solid var(--color-accent);
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 1.5rem 2rem;
  }
}
```

- [ ] **Step 3: Actualizar BaseLayout para usar clases**

```astro
<body>
  <div class="site-grid">
    <aside class="site-sidebar">
      <a href="/" style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--color-muted); text-decoration: none; margin-bottom: 3rem; display: block;">IC</a>
      <Nav />
    </aside>
    <div>
      <main><slot /></main>
      <Footer />
    </div>
  </div>
</body>
```

- [ ] **Step 4: Actualizar Nav para flex-direction responsivo**

En `Nav.astro`, cambiar el `<ul>` style a usar clase:

```css
/* global.css */
.nav-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.75rem; }
@media (max-width: 768px) { .nav-list { flex-direction: row; gap: 1.5rem; } }
```

- [ ] **Step 5: Build + verificar responsive**

```bash
bun run build 2>&1 | tail -5
bun dev
# Redimensionar ventana a <768px — nav debe cambiar a horizontal
```

- [ ] **Step 6: Commit**

```bash
git add src/layouts/BaseLayout.astro src/components/Nav.astro src/styles/global.css
git commit -m "feat: layout responsivo sidebar → top nav en mobile"
```

---

## Task 10: Verificación final CWV + Schema

- [ ] **Step 1: Build de producción limpio**

```bash
bun run build 2>&1
```
Expected: 6 páginas, sitemap-index.xml generado, 0 errores.

- [ ] **Step 2: Verificar sitemap**

```bash
cat dist/sitemap-index.xml
cat dist/sitemap-0.xml
```
Expected: 6 URLs listadas incluyendo `https://ignaciocubelas.com/`

- [ ] **Step 3: Verificar Schema.org**

```bash
cat dist/index.html | grep -A 20 'application/ld+json'
```
Expected: JSON con `@type: Person`, `sameAs` LinkedIn + GitHub.

- [ ] **Step 4: Commit final**

```bash
git add -A
git commit -m "chore: verificación final build producción"
```

---

## Verificación end-to-end

```bash
# 1. Build limpio
bun run build

# 2. Preview local
bun run preview
# → http://localhost:4321 — revisar las 6 rutas

# 3. Schema.org válido
# → https://validator.schema.org/ pegar HTML de index

# 4. Una vez deployed:
# /seo google pagespeed https://ignaciocubelas.com  (target: ≥95)
# /seo google inspect https://ignaciocubelas.com    (target: PASS indexed)
```

---

## Notas de implementación

- **Hover effects**: `onmouseover/onmouseout` inline son aceptables para este nivel de interactividad — sin JS bundle overhead
- **Fuentes Google Fonts**: cargar con `display=swap` garantiza LCP sin bloqueo
- **`font-size-adjust: from-font`**: evita CLS al hacer swap entre fuente web y fallback (modern-web-guidance: visually-stable-font-fallbacks)
- **Scroll-driven animations**: solo en browsers que soporten `(animation-timeline: view()) and (animation-range: entry)`. Firefox usa fallback IntersectionObserver
- **View Transitions**: `@view-transition { navigation: auto }` activa cross-document transitions en Chrome/Edge/Safari 26+. Firefox: sin transición (acceptable progressive enhancement)
- **0 JS innecesario**: el único JS es el fallback de IntersectionObserver (~15 líneas inline)
