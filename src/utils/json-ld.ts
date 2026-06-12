// Serializa schema.org para inyectar con set:html dentro de <script>.
// JSON.stringify no escapa "</script>": un valor que lo contenga rompería
// el bloque y ejecutaría HTML arbitrario (defensa en profundidad si algún
// día los títulos llegan de una fuente externa).
export function safeJsonLd(obj: unknown): string {
  return JSON.stringify(obj).replace(/<\/script/gi, '<\\/script');
}
