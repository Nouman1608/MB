// Extra helpers for chunk c02 AQA A-level Chemistry figures.
export * from './_aqa-chem-c01-helpers.mjs';
import { C, t, tc, rect } from './_aqa-chem-c01-helpers.mjs';
// White panel with a coloured heading. Returns nothing; pushes onto o.
export function pnl(o, y, h, head, x = 50, w = 800) {
  o.push(rect(x, y, w, h, '#ffffff', C.panelEdge, 2.5, 14));
  if (head) o.push(t(x + 20, y + 36, head, { size: 20, weight: 700, fill: C.tealDark }));
}
// Double bond drawn as two parallel lines between (x1,y1) and (x2,y2); offset d px.
export function dbond(x1, y1, x2, y2, d = 4.5, col = C.ink, w = 3.2) {
  const L = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / L * d, ny = (x2 - x1) / L * d;
  const l = (a, b, c, e) => `<line x1="${(a).toFixed(1)}" y1="${b.toFixed(1)}" x2="${c.toFixed(1)}" y2="${e.toFixed(1)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
  return l(x1 + nx, y1 + ny, x2 + nx, y2 + ny) + l(x1 - nx, y1 - ny, x2 - nx, y2 - ny);
}
// Square bracket pair around a box (x,y,w,h) with optional charge text at top right.
export function brackets(o, x, y, w, h, charge = '') {
  const k = 12;
  o.push(`<path d="M${x + k},${y} L${x},${y} L${x},${y + h} L${x + k},${y + h}" fill="none" stroke="${C.ink}" stroke-width="3.5"/>`);
  o.push(`<path d="M${x + w - k},${y} L${x + w},${y} L${x + w},${y + h} L${x + w - k},${y + h}" fill="none" stroke="${C.ink}" stroke-width="3.5"/>`);
  if (charge) o.push(t(x + w + 6, y + 8, charge, { size: 22, weight: 700 }));
}
export { tc };
