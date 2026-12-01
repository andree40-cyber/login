// ============================================================================
// UTILS — Utilidades compartidas
// ============================================================================

export function respectsReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}