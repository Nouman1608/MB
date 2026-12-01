// Shared helpers for the Cambridge O Level Economics 2281 figure scripts.
// All figures are conceptual: labels and numbers are only those printed on both the study guide and its revision notes.
export * from './_ibdp-economics-helpers.mjs';
import { C, t, arrow, rect } from './_ibdp-economics-helpers.mjs';

export const BLUE = '#dfe9f6';
export const ORANGE = '#f3d9c8';

// Plain labelled box: bold heading plus pre-split lines (left aligned or centred).
export function lbox(x, y, w, h, head, lines, { fill = C.tealLight, edge = C.tealDark, size = 16, lh = 22, hsize = 19, anchor = 'start' } = {}) {
  const cx = anchor === 'middle' ? x + w / 2 : x + 16;
  let s = rect(x, y, w, h, fill, edge, 3, 14);
  let yy = y + 14 + hsize;
  if (head) { s += t(cx, yy, head, { size: hsize, weight: 700, fill: edge, anchor }); yy += 6; }
  for (const l of lines) { yy += lh; s += t(cx, yy, l, { size, anchor }); }
  return s;
}
// Down arrow between stacked boxes.
export const down = (x, y1, y2, o = {}) => arrow(x, y1, x, y2, { w: 3.5, ...o });
// Small circled number badge.
export function num(cx, cy, label, fill = C.mustard) {
  return `<circle cx="${cx}" cy="${cy}" r="15" fill="${fill}" stroke="${C.ink}" stroke-width="2.5"/>` + t(cx, cy + 6, label, { size: 17, weight: 700, anchor: 'middle' });
}
