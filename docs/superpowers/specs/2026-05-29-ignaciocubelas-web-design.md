# ignaciocubelas.com — Design Spec

> Documento histórico: el objetivo, los textos y el diseño ya no son vigentes. Ver `docs/decisions/004-la-ria.md`.

**Fecha:** 2026-05-29  
**Dominio:** ignaciocubelas.com  
**Carpeta:** `~/Documents/Proyectos/IgnacioCubelas`

---

## Contexto

Web de marca personal de Ignacio Cubelas. Objetivo dual con igual peso:
- Atraer **ofertas de empleo asalariado** (posiciones senior tech)
- Atraer **clientes de consultoría** (proyectos IA/automatización)

Estrategia: no vender directamente. El contenido y los proyectos demuestran competencia; el contacto llega solo. La web funciona como presencia pública permanente: quién soy, qué hago, qué he construido.

Web independiente de IdentidadArtificial. El blog vive en IdentidadArtificial; esta web enlaza allí para artículos destacados.

---

## Stack

| Capa | Tecnología |
|------|-----------|
| Framework | Astro 6 |
| Estilos | Tailwind CSS v4 |
| Tipografía | Newsreader (display serif; el spec original decía Fraunces) + DM Sans (cuerpo) + JetBrains Mono (código/detalles) |
| Deploy | Cloudflare Pages |
| Dominio | ignaciocubelas.com |

---

## Estructura de páginas

| Ruta | Propósito |
|------|-----------|
| `/` | Hero + resumen de secciones |
| `/sobre` | Bio extendida, enfoque profesional |
| `/proyectos` | Portfolio de proyectos propios |
| `/experiencia` | CV/trayectoria profesional |
| `/articulos` | Artículos destacados → enlaza a IdentidadArtificial |
| `/contacto` | Formulario + canales (LinkedIn, email) |

---

## Diseño visual

**Dirección estética:** Editorial Typographic — tipografía como protagonista. Sin imágenes decorativas. Parece una revista de arquitectura o un manifiesto. Inusual en el mundo tech.

### Paleta

```css
--color-bg:        #F5F0E8;  /* crema cálido */
--color-text:      #1A1714;  /* casi negro cálido */
--color-accent:    #C8B89A;  /* arena — solo detalles, líneas, separadores */
--color-muted:     #6B6560;  /* texto secundario */
```

### Tipografía

- **Display:** Newsreader (variable, serif; spec original: Fraunces) — titulares enormes, peso 700–900, óptico `opsz`
- **Cuerpo:** DM Sans — legible, geometric, no genérica
- **Mono:** JetBrains Mono — labels técnicos, números, metadatos

### Layout

- Grid asimétrico: contenido desplazado a la derecha, números/etiquetas flotando a la izquierda
- Navegación lateral vertical en desktop (estilo editorial)
- Espaciado generoso — respirar entre secciones
- Sin imágenes de fondo, sin gradientes, sin sombras decorativas

### Animaciones

- Entrada por página: líneas de texto aparecen de abajo hacia arriba con stagger (CSS puro, scroll-driven)
- Hover en proyectos: reveal de descripción con `clip-path`
- View Transitions API para navegación entre páginas
- Cero JS de animación — solo CSS

---

## SEO y rendimiento

### Core Web Vitals (targets desde día 1)

| Métrica | Target | Táctica |
|---------|--------|---------|
| LCP | < 2.5s | Sin imágenes hero, `font-display: swap`, fuentes preloaded |
| INP | < 200ms | Astro = 0 JS por defecto |
| CLS | < 0.1 | Dimensiones explícitas en todos los elementos |

### Structured Data (Schema.org)

- `Person` en homepage → nombre, cargo, LinkedIn, GitHub
- `ProfilePage` en `/sobre`
- `ItemList` en `/proyectos`
- `BreadcrumbList` en todas las páginas interiores
- Objetivo: construir entidad Knowledge Graph para "Ignacio Cubelas"

### SEO técnico

- `sitemap.xml` generado por Astro
- `robots.txt` permisivo
- Canonical URLs en cada página
- OG + Twitter meta en cada ruta
- `lang="es"` — todo el contenido en español
- `hreflang` si se añade versión en inglés en el futuro

### Keywords objetivo

| Página | Keyword principal |
|--------|-----------------|
| `/` | "Ignacio Cubelas" |
| `/sobre` | "experto automatización IA España" |
| `/proyectos` | "proyectos IA Python Astro" |
| `/experiencia` | "consultor tecnología IA" |

### Skills activas durante implementación

- `modern-web-guidance` — patrones de scroll, animaciones, CWV, layout
- `seo-google` — validación una vez live (CrUX, GSC, PageSpeed)

---

## Contenido (borrador)

### Hero

```
Ignacio Cubelas

Tecnología, automatización e inteligencia artificial.
Construyo sistemas que piensan, herramientas que funcionan.

[tagline secundario]
Disponible para proyectos de consultoría y posiciones senior en equipos tech.

CTA: Contactar · Ver proyectos
```

### Sobre mí (párrafo corto)

> Trabajo en la intersección entre tecnología, contenido y automatización. He construido pipelines de datos, motores de categorización, sistemas editoriales con IA y herramientas financieras. Me interesa que las máquinas hagan el trabajo tedioso para que las personas puedan hacer el trabajo que importa.

### Proyectos (a detallar)

- **CuentasKlaras** — Flask app, análisis de extractos bancarios, informes HTML
- **IdentidadArtificial** — Blog Astro sobre IA editorial, MDX, transparencia algorítmica
- **SCITP** — Motor de categorización de transacciones, Python

### Links

- LinkedIn: linkedin.com/in/icubelas
- GitHub: github.com/iCBCreate

---

## Lo que NO tiene esta web

- Sección "Servicios" o "Tarifas" — el contenido vende de forma indirecta
- Blog propio — los artículos apuntan a IdentidadArtificial
- Portfolio de clientes/casos de éxito (de momento)
- Versión en inglés (de momento)

---

## Criterios de éxito

- Lighthouse score ≥ 95 en todas las categorías
- Schema.org `Person` validado en Rich Results Test
- Aparece en primera página de Google para "Ignacio Cubelas" en < 3 meses
- CTA de contacto visible sin scroll en desktop
