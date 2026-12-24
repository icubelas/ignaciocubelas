# SEO Strategy — ignaciocubelas.com

> Desde el rediseño del 2026-12-24 el objetivo es solo la búsqueda por nombre. Las
> palabras clave de nicho y las menciones a empleo y consultoría quedan como
> histórico. Lo vigente está en `docs/seo-geo/`.

## Objetivo

Aparecer en primera página de Google para búsquedas de marca propia y términos de nicho relacionados con IA, automatización y desarrollo en España.

## Keywords objetivo

### Branded (alta prioridad)
| Keyword | Intención | Página |
|---------|-----------|--------|
| ignacio cubelas | Branded | `/` |
| ignacio cubelas fortes | Branded | `/` |
| ignacio cubelas ia | Branded + nicho | `/` |

### Nicho (media prioridad)
| Keyword | Volumen est. | Página |
|---------|-------------|--------|
| consultor automatización ia españa | Bajo / nicho | `/sobre` |
| desarrollador astro python ia | Bajo / nicho | `/proyectos` |
| experto llm agentes español | Bajo / nicho | `/sobre` |
| ingeniero automatización freelance | Medio | `/contacto` |

## Estrategia de entidad (Knowledge Graph)

Para que Google reconozca "Ignacio Cubelas" como entidad:
1. Schema.org `Person` en homepage con `sameAs` apuntando a LinkedIn + GitHub + IdentidadArtificial
2. Consistencia NAP: mismo nombre exacto en todas las propiedades digitales
3. Menciones externas: artículos en IdentidadArtificial deben enlazar a ignaciocubelas.com
4. LinkedIn debe mencionar el dominio
5. GitHub profile debe enlazar al dominio

## Fases

### Fase 1 — Fundación (mes 1)
- [ ] Site live con todas las páginas
- [ ] Schema.org validado en Rich Results Test
- [ ] Submit sitemap a Google Search Console
- [ ] Verificar indexación con `/seo google inspect`
- [ ] PageSpeed ≥ 95 con `/seo google pagespeed`

### Fase 2 — Señales (mes 2–3)
- [ ] 3–5 artículos en IdentidadArtificial enlazando a ignaciocubelas.com
- [ ] LinkedIn actualizado con dominio
- [ ] GitHub profile README enlazando al dominio
- [ ] Primera aparición en GSC para branded terms
- [ ] Medir con `/seo google gsc`

### Fase 3 — Optimización (mes 4+)
- [ ] Analizar queries en GSC — quick wins posición 4–10
- [ ] Optimizar páginas con menor CTR
- [ ] Evaluar añadir versión en inglés si hay tráfico internacional
- [ ] CrUX history trend con `/seo google crux-history`

## Métricas de éxito

| Métrica | Target | Plazo |
|---------|--------|-------|
| Posición branded "Ignacio Cubelas" | Top 3 | 1 mes |
| Lighthouse Performance | ≥ 95 | Día 1 |
| Lighthouse SEO | 100 | Día 1 |
| Schema.org Person validado | ✓ | Día 1 |
| Indexado en GSC | ✓ | Semana 1 |
| Aparición nicho keywords | Top 10 | 3 meses |

## Herramientas

- `seo-google` skill — CrUX, GSC, PageSpeed, inspect, entities
- `seo-schema` skill — validar structured data
- `seo-technical` skill — auditoría técnica completa
- Google Rich Results Test — validar Schema.org
- Google Search Console — monitoreo ongoing

## Inventario operativo

La estructura de mantenimiento vive en `docs/seo-geo/`:

- `page-map.md` para intención, schema y estado por URL
- `entity-profile.md` para datos canónicos de Ignacio Cubelas
- `geo-playbook.md` para `llms.txt`, AI Search y señales generativas
- `release-checklist.md` para validar cambios antes de publicar

## Notas

- No perseguir keywords de alto volumen — nicho + branded es suficiente para el objetivo (empleo + consultoría)
- Contenido evergreen en `/sobre` y `/proyectos` — no requiere actualización frecuente
- El blog (IdentidadArtificial) es el motor de contenido; esta web es el destino de conversión
