# Change Protocol

Checklist para que la documentación acompañe cada cambio de la web.

## Cambia una página

- [ ] Actualizar `pages.md`.
- [ ] Revisar `docs/seo-geo/page-map.md`.
- [ ] Revisar `public/llms.txt` si afecta páginas principales.
- [ ] Revisar navegación si la ruta entra o sale del menú.
- [ ] Anotar en `change-log.md` si cambia intención, estructura o posicionamiento.

## Cambia un componente compartido

- [ ] Actualizar `components.md` si cambia contrato, uso o responsabilidad.
- [ ] Revisar páginas que lo consumen.
- [ ] Validar que no introduce JavaScript innecesario.

## Cambia contenido o datos

- [ ] Actualizar `content-model.md` si cambia fuente, formato o consumidor.
- [ ] Revisar páginas afectadas.
- [ ] Revisar SEO/GEO si el contenido cambia señales públicas.

## Cambia SEO/GEO

- [ ] Actualizar `docs/seo-geo/`.
- [ ] Revisar `public/robots.txt`, `public/llms.txt` y sitemap generado.
- [ ] Mantener coherencia con `docs/seo-strategy.md`.

## Validación mínima

- [ ] `bunx astro build --config astro.local.config.mjs`
- [ ] Revisar rutas afectadas en local.
- [ ] `git diff --check`
