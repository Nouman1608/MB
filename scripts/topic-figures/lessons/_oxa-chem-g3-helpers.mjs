// Shared helpers for OxfordAQA A-level Chemistry (9620) revision-notes figures, group G3.
export * from './_aqa-chem-c01-helpers.mjs';
export { atomAt, arm, fix2, finish } from './_aqa-chem-c04-helpers.mjs';
export { level } from './_aqa-chem-c03-helpers.mjs';
import { C, t, tc, rect, circ } from './_aqa-chem-c01-helpers.mjs';
// Rounded white panel with heading.
export function pn(o, x, y, w, h, head, edge = C.panelEdge, headFill = C.tealDark) {
  o.push(rect(x, y, w, h, '#ffffff', edge, 2.5, 14));
  if (head) o.push(t(x + 18, y + 32, head, { size: 19, weight: 700, fill: headFill }));
}
// Key swatch with text.
export function key(o, x, y, fill, s, size = 15) {
  o.push(rect(x, y, 18, 18, fill, C.ink, 2, 3)); o.push(t(x + 26, y + 15, s, { size }));
}
// Colour swatch disc.
export const swatch = (o, x, y, fill, r = 16) => o.push(circ(x, y, r, fill, C.ink, 2.5));
export { dbond } from './_aqa-chem-c02-helpers.mjs';
