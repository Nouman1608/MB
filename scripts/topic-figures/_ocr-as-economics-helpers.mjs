// Shared helpers for the OCR AS Level Economics (H060) revision-notes figures.
import { C, svg, t, panel, path, badge } from './style.mjs';
import { axes, dash, line, dot, rect } from './shapes.mjs';
import { card, arrow, wrap, W } from './aqa-gcse-economics-helpers.mjs';

export const axesLow = (x0, y0, w, h, xl, yl) => axes(x0, y0, w, h, '', yl) + t(x0 + w - 4, y0 + 58, xl, { size: 18, weight: 700, anchor: 'end' });
export { C, svg, t, panel, path, badge, axes, dash, line, dot, rect, card, arrow, wrap, W };

// A plot area in 0..1 space. mkPlot(x0, y0, w, h) -> { X(u), Y(v), x0, y0, w, h }
export function mkPlot(x0, y0, w, h) {
  return { x0, y0, w, h, X: (u) => x0 + u * w, Y: (v) => y0 - v * h };
}
// Polyline path for f over [u0,u1] in plot space.
export function crv(p, f, u0, u1, col, sw = 4, n = 30) {
  const pts = [];
  for (let i = 0; i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n; pts.push(`${i ? 'L' : 'M'}${p.X(u).toFixed(1)},${p.Y(f(u)).toFixed(1)}`); }
  return path(pts.join(' '), { stroke: col, w: sw });
}
// Straight segment in plot space.
export const seg = (p, u1, v1, u2, v2, col, sw = 4) => line(p.X(u1), p.Y(v1), p.X(u2), p.Y(v2), col, sw);
export const lab = (x, y, s, col = C.ink, size = 20, anchor = 'start', weight = 700) => t(x, y, s, { size, weight, fill: col, anchor });
// Dashed guides from a point down to the x-axis and left to the y-axis, with tick labels outside the axes.
export function guides(p, u, v, xl, yl, col = C.muted) {
  return dash(p.X(u), p.Y(v), p.X(u), p.y0, col, 2) + dash(p.X(u), p.Y(v), p.x0, p.Y(v), col, 2)
    + (xl ? lab(p.X(u), p.y0 + 22, xl, C.ink, 17, 'middle') : '') + (yl ? lab(p.x0 - 10, p.Y(v) + 6, yl, C.ink, 17, 'end') : '');
}
export const H = (n) => Math.ceil(n);

// Linear AD (P = a - b*Y) and SRAS (P = c + d*Y) in plot space, with parallel shifts s (in Y).
export const adF = (a, b, s = 0) => (u) => a - b * (u - s);
export const asF = (c, d, s = 0) => (u) => c + d * (u - s);
export function cross(f1, f2) {
  // f(u) = m*u + k; find u where equal using two sample points
  const m1 = f1(1) - f1(0), k1 = f1(0), m2 = f2(1) - f2(0), k2 = f2(0);
  const u = (k2 - k1) / (m1 - m2);
  return { u, v: m1 * u + k1 };
}
// Card column helper: stack cards at x, width w, starting y; returns { svg, bottom }
export function stack(x, y, w, cards, gap = 16) {
  let s = '', yy = y;
  for (const c of cards) { const r = card(x, yy, w, c); s += r.svg; yy += r.h + gap; }
  return { svg: s, bottom: yy - gap };
}
