/**
 * D-557 -- scrolling that respects "reduce motion".
 *
 * The stylesheet's `scroll-behavior: auto` under prefers-reduced-motion does
 * not reach scripts: scrollIntoView({ behavior: 'smooth' }) animates anyway.
 * Scripts that scroll the page ask this helper instead.
 */
export const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
