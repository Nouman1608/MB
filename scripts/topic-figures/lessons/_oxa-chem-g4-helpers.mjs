// Shared helpers for the OxfordAQA A-level Chemistry (9620) organic revision-notes figures (group 4).
export * from './_aqa-chem-c02-helpers.mjs';
import { C, t, tc, circ, path, curly, rect, eDot } from './_aqa-chem-c02-helpers.mjs';

// Atom label (bold) on a background disc; returns nothing.
export const A = (o, x, y, s, { size = 22, r = 16, fill = C.bg, col = C.ink } = {}) => {
  o.push(circ(x, y, r, fill, 'none', 0)); o.push(tc(x, y + size * 0.35, s, { size, weight: 700, fill: col }));
};
// Pointy-top hexagon ring with optional inner circle (delocalised ring). Returns vertices.
export function ring(o, cx, cy, r, { circle = true, col = C.ink, w = 3.5 } = {}) {
  const v = [0, 1, 2, 3, 4, 5].map((i) => { const a = ((-90 + 60 * i) * Math.PI) / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
  o.push(path('M' + v.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' L') + ' Z', { stroke: col, w }));
  if (circle) o.push(circ(cx, cy, r * 0.6, 'none', col, 2.5));
  return v;
}
// Reaction arrow with a label above.
export const rarrow = (o, x1, x2, y, label = '', { col = C.ink, size = 15 } = {}) => {
  o.push(`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${col}" stroke-width="4" marker-end="url(#ah)"/>`);
  if (label) (Array.isArray(label) ? label : [label]).forEach((l, i, a) => o.push(tc((x1 + x2) / 2, y - 12 - (a.length - 1 - i) * (size + 4), l, { size, fill: C.muted })));
};
// Numbered curly-arrow badge.
export const nb = (o, x, y, n) => { o.push(circ(x, y, 13, C.mustard, C.ink, 2.5)); o.push(tc(x, y + 5, String(n), { size: 15, weight: 700 })); };
export { curly, rect, eDot, t, tc, circ, path, C };
