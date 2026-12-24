# Components

Inventario de componentes compartidos.

| Componente | Archivo | Uso | Notas de mantenimiento |
| --- | --- | --- | --- |
| Base layout | `src/layouts/BaseLayout.astro` | Todas las páginas | Exige `paisaje`: decide la precarga, el color de la barra y la letra de la cabecera. Emite `Person` y `WebSite` si la página es indexable. `slot="pie"` cambia el pie |
| Legal layout | `src/layouts/LegalLayout.astro` | Aviso legal, privacidad y cookies | Cada apartado es `<section>` con `h2` y `div` |
| SEO head | `src/components/SeoHead.astro` | Vía layout | Añade «\| Ignacio Cubelas» si el título no lleva el nombre; canonical con barra final |
| Cabecera | `src/components/Nav.astro` | Vía layout | Menú de escritorio y `<details>` en móvil, que funciona sin JavaScript |
| Pie | `src/components/Footer.astro` | Vía layout | Con `titulo` lleva el cierre grande sobre el paisaje; `claro` usa la niebla |
| Franja | `src/components/Franja.astro` | Páginas interiores | `luz`, `x` e `y` encuadran el paisaje; `fina` la deja sin texto |
| Ventana | `src/components/Ventana.astro` | Ejemplos de panel | `aviso` es obligatorio |
| Extracto | `src/components/Extracto.astro` | `/`, `/proyectos/paneles` | Demostración con JavaScript; una por página |
| Trayectoria | `src/components/Trayectoria.astro` | `/`, `/experiencia` | `detalle` añade los meses. Datos en `src/content/trayectoria.ts` |
| Notas | `src/components/Notas.astro` | `/proyectos/paneles` | «Cómo lo comprueba» y «Qué aprendí» |
| Ruta | `src/components/Ruta.astro` | Paneles y artículos | Ruta de navegación visible; debe coincidir con `BreadcrumbList` |
| Esquema | `src/components/Esquema.astro` | `/articulos` | Dibujo por artículo; si no hay, usa la portada |
| Icono, Sello, Símbolos | `src/components/{Icono,Sello,Simbolos}.astro` | Toda la web | Dibujos SVG compartidos |

## Reglas

- No añadir Astro islands ni JavaScript de cliente salvo necesidad clara.
- Si un componente cambia de contrato, actualizar su fuente de datos y este
  inventario.
- Si un componente afecta SEO visible, revisar `docs/seo-geo/`.
- Si un componente afecta navegación, revisar `pages.md` y `public/llms.txt`.
