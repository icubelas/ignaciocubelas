# GEO / AI Search Playbook

GEO aquí significa optimización para respuestas generativas y buscadores con IA.
No sustituye SEO técnico; lo complementa con señales claras, verificables y
fáciles de resumir.

## Superficie pública

- `public/llms.txt`: resumen breve para asistentes y motores IA.
- `public/robots.txt`: permite bots de búsqueda IA y bloquea algunos de
  entrenamiento. `GPTBot` y `ClaudeBot`, que son de entrenamiento, están permitidos.
- Schema.org por página: fuente estructurada para entidad, artículos y contacto.

## Reglas para `llms.txt`

- Mantenerlo corto y factual.
- No listar proyectos o servicios que ya no existan en la web.
- Enlazar solo URLs canónicas.
- Sin correo ni otros datos de contacto: basta el enlace al formulario.
- Es una propuesta de la comunidad, sin efecto demostrado: mantenerlo, no contar con él.
- Revisarlo cada vez que cambien `/`, `/sobre`, `/proyectos` o `/contacto`.

## Reglas para contenido GEO

- Cada página importante debe poder responder en una frase:
  "Qué es esta página y por qué importa".
- Priorizar nombres propios, roles, lugares y tecnologías reales.
- Evitar claims vagos como "experto líder" si no están sustentados.
- Repetir entidad y contexto de forma natural, no por keyword stuffing.
- Mantener conexiones claras entre Ignacio Cubelas, Galicia Business School,
  Identidad Artificial y los cuatro paneles.

## Señales a revisar cuando la web crezca

- Nuevos proyectos: añadir a `page-map.md`, schema `ItemList` y `llms.txt` si son
  públicos y relevantes.
- Nuevas piezas editoriales: decidir si son locales o enlaces externos antes de
  indexarlas.
- Nuevas menciones externas: añadir solo si son estables y públicas.
- Cambios de posicionamiento profesional: actualizar entidad, metas y `llms.txt`
  en la misma tanda.
