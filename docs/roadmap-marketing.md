# Roadmap de marketing — ignaciocubelas.com

Fase 2 del plan de mejora (2026-06-10). La Fase 1 (conversión, assets, schema, medición) está implementada; esto es el plan de crecimiento continuo. Revisar mensualmente.

## 1. Contenido (`/articulos`)

- **Cadencia:** 1–2 artículos/mes. Mejor constancia que volumen.
- **Temas** (keywords de `docs/seo-strategy.md`): n8n y automatización práctica, IA aplicada a PYMEs, casos reales (anonimizados) de procesos automatizados, criterio antes que herramienta.
- **Formato:** 800–1500 palabras, un problema concreto por pieza, código o capturas cuando aporten.
- **CTA:** cada artículo cierra con enlace a `/contacto` ("¿Tienes un proceso parecido atascado?").
- **Reparto con IdentidadArtificial:** ver ADR 002 enmendado — aquí piezas breves de marca; allí editorial largo.

## 2. Proyectos como case studies

`/proyectos` hoy muestra solo IdentidadArtificial. Convertir en mini case studies con estructura **problema → sistema → resultado**:

- **CuentasKlaras** — XLS bancarios → informe financiero automático (pipeline Flask/Python).
- **SCITP** — motor de categorización de miles de transacciones.
- **IdentidadArtificial** — ya presente; añadir métricas si las hay.

Aunque sean proyectos internos, demuestran capacidad real en producción — exactamente lo que vende la narrativa de /sobre.

## 3. Distribución

- Republicar resumen de cada artículo en LinkedIn con enlace al canónico (no el texto completo: el clic va al dominio).
- Enlaces cruzados IdentidadArtificial ↔ ignaciocubelas.com (fase 2 de `docs/seo-strategy.md`).
- Firma de email con enlace a la web.

## 4. Local / GEO (Vigo, Galicia)

- Entity profile ya recoge Vigo/Galicia; schema `address` presente en Person.
- Pieza orientada a tejido empresarial gallego (p. ej. "Automatización para PYMEs gallegas: por dónde empezar") — conecta con la experiencia en junta directiva mencionada en /experiencia.
- Mención de Galicia Business School ya existe en /sobre; valorar enlace entrante desde su web si procede.

## 5. Medición mensual

| Fuente | Métrica | Señal |
|---|---|---|
| Google Search Console | impresiones, CTR, posición por query | qué contenido posiciona |
| Cloudflare Web Analytics | páginas top, referrers | de dónde llega tráfico |
| Formulario contacto | envíos/mes | conversión real |

Ritual: primera semana de cada mes, 30 minutos — revisar las tres fuentes y decidir el tema del siguiente artículo según lo que ya tracciona.

## 6. Pendientes que dependen de Ignacio

- [ ] Foto personal → `/sobre` (panel lateral), `Person.image` en schema, y rediseño de `og-default.jpg` (la actual es ciudad genérica IA, off-brand respecto al diseño editorial crema; texto ilegible en previews).
- [ ] Alta Resend + secret `RESEND_API_KEY` (ver `docs/deployment.md` §2b).
- [ ] Alta Cloudflare Web Analytics + pegar beacon (ver `docs/deployment.md` §2c).
- [ ] Verificar dominio en Google Search Console.
