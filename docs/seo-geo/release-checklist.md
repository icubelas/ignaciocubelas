# SEO/GEO Release Checklist

Usar antes de publicar cambios de contenido, estructura o nuevas páginas.

## Técnico

- [ ] La página tiene un solo H1 claro.
- [ ] `title` y `description` son únicos y describen la intención real.
- [ ] Canonical absoluta y con barra final, igual que los enlaces internos.
- [ ] La página aparece o queda excluida del sitemap de forma intencional.
- [ ] `robots.txt` no bloquea páginas importantes.
- [ ] No hay enlaces internos rotos.

## Schema

- [ ] El schema representa contenido visible.
- [ ] `Person` mantiene nombre, URL y `sameAs` correctos.
- [ ] `BlogPosting` solo se usa en piezas editoriales reales.
- [ ] `ItemList` en `/proyectos` coincide con proyectos públicos actuales.

## GEO

- [ ] `public/llms.txt` no contiene proyectos, claims o disponibilidad obsoletos.
- [ ] La página puede resumirse con una frase factual.
- [ ] La entidad "Ignacio Cubelas" queda conectada al tema principal cuando aplica.
- [ ] IdentidadArtificial se trata como proyecto/publicación externa salvo decisión
  contraria documentada.

## Privacidad y veracidad

- [ ] Sin correo personal (salvo en `/privacidad/` y `/aviso-legal/`), teléfono, bancos, cifras reales ni datos de la red de casa.
- [ ] Cada ejemplo de panel lleva su aviso de datos inventados.

## Validación local

- [ ] `npx astro build --config astro.local.config.mjs`
- [ ] Revisar HTML generado de páginas afectadas.
- [ ] En producción, validar sitemap y Search Console.
