// Small drawing helpers for the Cambridge O Level Statistics (4040) figures: scales, ticks, labels.
import { C, t } from './style.mjs';
import { line } from './shapes.mjs';

export const lin = (d0, d1, r0, r1) => (v) => r0 + ((v - d0) * (r1 - r0)) / (d1 - d0);
export const fx = (n, d = 2) => String(+n.toFixed(d));
export const tc = (x, y, s, o = {}) => t(x, y, s, { anchor: 'middle', ...o });
export const grid = (x1, y1, x2, y2) => line(x1, y1, x2, y2, '#d6dfde', 1.5);

// plain L-shaped axes (no arrows) with the origin at (x0, y0), width w, height h
export const frame = (x0, y0, w, h) =>
  line(x0, y0, x0 + w, y0, C.ink, 3) + line(x0, y0, x0, y0 - h, C.ink, 3);

export function xTicks(sx, vals, y, { size = 15, label = (v) => v, gridTo = null } = {}) {
  return vals.map((v) => (gridTo !== null ? grid(sx(v), y, sx(v), gridTo) : '') + line(sx(v), y, sx(v), y + 7, C.ink, 2) + tc(sx(v), y + 27, label(v), { size, fill: C.muted })).join('');
}
export function yTicks(sy, vals, x, { size = 15, label = (v) => v, gridTo = null } = {}) {
  return vals.map((v) => (gridTo !== null ? grid(x, sy(v), gridTo, sy(v)) : '') + line(x - 7, sy(v), x, sy(v), C.ink, 2) + t(x - 12, sy(v) + 5, label(v), { size, fill: C.muted, anchor: 'end' })).join('');
}
export const cross = (x, y, col = C.ink, s = 7, w = 3) =>
  line(x - s, y - s, x + s, y + s, col, w) + line(x - s, y + s, x + s, y - s, col, w);
export const poly = (pts, col = C.ink, w = 3, fill = 'none') =>
  `<polyline points="${pts.map((p) => p.map((v) => +v.toFixed(1)).join(',')).join(' ')}" fill="${fill}" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
