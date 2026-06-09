# GEO / AI Search Playbook

GEO aquí significa optimización para respuestas generativas y buscadores con IA.
No sustituye SEO técnico; lo complementa con señales claras, verificables y
fáciles de resumir.

## Superficie pública

- `public/llms.txt`: resumen breve para asistentes y motores IA.
- `public/robots.txt`: permite bots de búsqueda IA y bloquea scrapers de
  entrenamiento no deseados.
- Schema.org por página: fuente estructurada para entidad, artículos y contacto.

## Reglas para `llms.txt`

- Mantenerlo corto y factual.
- No listar proyectos o servicios que ya no existan en la web.
- Enlazar solo URLs canónicas.
- Reflejar el tono actual: conversación, criterio, procesos, sistemas.
- Revisarlo cada vez que cambien `/`, `/sobre`, `/proyectos` o `/contacto`.

## Reglas para contenido GEO

- Cada página importante debe poder responder en una frase:
  "Qué es esta página y por qué importa".
- Priorizar nombres propios, roles, lugares y tecnologías reales.
- Evitar claims vagos como "experto líder" si no están sustentados.
- Repetir entidad y contexto de forma natural, no por keyword stuffing.
- Mantener conexiones claras entre Ignacio Cubelas, IdentidadArtificial,
  automatización, IA aplicada y sistemas editoriales.

## Señales a revisar cuando la web crezca

- Nuevos proyectos: añadir a `page-map.md`, schema `ItemList` y `llms.txt` si son
  públicos y relevantes.
- Nuevas piezas editoriales: decidir si son locales o enlaces externos antes de
  indexarlas.
- Nuevas menciones externas: añadir solo si son estables y públicas.
- Cambios de posicionamiento profesional: actualizar entidad, metas y `llms.txt`
  en la misma tanda.
