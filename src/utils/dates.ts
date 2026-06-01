export function formatDateShort(date: Date): string {
  return date.toLocaleDateString('es-ES', { year: 'numeric', month: 'short' });
}

export function formatDateLong(date: Date): string {
  return date.toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });
}
