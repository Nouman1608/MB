// Shared helpers for the Edexcel IGCSE Chemistry (4CH1) revision-notes figures.
import { C, svg, panel, t } from '../style.mjs';
import { rect, line, dot, note } from '../shapes.mjs';
import { wrap, tableRows, gridCards, W } from './_cambridge-igcse-commerce-helpers.mjs';
export { C, svg, panel, t, rect, line, dot, note, wrap, tableRows, gridCards, W };
// Closing note: plain lines (no bold head), wrapped at about 84 characters.
export function finish(o, y, title, lines) {
  const ls = lines.flatMap((l) => wrap(l, 15.5, 740));
  const n = note(50, y + 24, W - 100, ls.map((s) => [s]), { head: false });
  o.push(n.svg);
  return svg(W, Math.ceil(y + 24 + n.height + 40), title, o.join('\n'));
}
export { arrow, path, tl } from '../style.mjs';

// Rounded box with centred lines (first line bold when head). Returns nothing; pushes to o.
export function box(o, x, y, w, h, lines, { fill = C.tealLight, edge = C.tealDark, size = 17, head = true, color = C.ink } = {}) {
  o.push(rect(x, y, w, h, fill, edge, 3, 12));
  const lh = size * 1.35, top = y + h / 2 - (lines.length * lh) / 2 + size * 0.95;
  lines.forEach((l, i) => o.push(t(x + w / 2, top + i * lh, l, { size, anchor: 'middle', weight: head && i === 0 ? 700 : 400, fill: head && i === 0 ? edge : color })));
}
// Wrapped left-aligned text block; returns y after block.
export function para(o, x, y, s, maxW, { size = 17, fill = C.ink, weight = 400, lh = 1.4 } = {}) {
  wrap(s, size, maxW).forEach((l, i) => o.push(t(x, y + i * size * lh, l, { size, fill, weight })));
  return y + wrap(s, size, maxW).length * size * lh;
}
export const nLines = (s, size, maxW) => wrap(s, size, maxW).length;
// Electron marks: dot or cross
export const eDot = (x, y, col = C.ink) => `<circle cx="${x}" cy="${y}" r="5" fill="${col}"/>`;
export const eCross = (x, y, col = C.rust) => `<path d="M${x - 5},${y - 5} L${x + 5},${y + 5} M${x - 5},${y + 5} L${x + 5},${y - 5}" stroke="${col}" stroke-width="3" stroke-linecap="round"/>`;
// n dots evenly around a circle
export function ringDots(cx, cy, r, n, col = C.ink, start = -90) {
  let s = '';
  for (let i = 0; i < n; i++) { const a = ((start + (360 / n) * i) * Math.PI) / 180; s += eDot(Math.round(cx + r * Math.cos(a)), Math.round(cy + r * Math.sin(a)), col); }
  return s;
}
export const circ = (cx, cy, r, fill = 'none', edge = C.ink, w = 2.5) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${edge}" stroke-width="${w}"/>`;
// Test tube (open top) with liquid fill; (x,y) top-left
export function tube(x, y, w, h, fill, level = 40) {
  const r = w / 2, yb = y + h - r;
  let s = '';
  if (fill) s += `<path d="M${x},${y + level} L${x},${yb} A${r},${r} 0 0 0 ${x + w},${yb} L${x + w},${y + level} Z" fill="${fill}"/>`;
  s += `<path d="M${x},${y} L${x},${yb} A${r},${r} 0 0 0 ${x + w},${yb} L${x + w},${y}" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`;
  return s;
}
