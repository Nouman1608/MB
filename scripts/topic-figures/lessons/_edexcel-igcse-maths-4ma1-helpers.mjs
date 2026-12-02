// Shared helpers for the Edexcel IGCSE Mathematics A (4MA1) revision-notes figures.
import assert from 'node:assert/strict';
import { C, svg, panel, t, tl, arrow, path, badge } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export { assert, C, svg, panel, t, tl, arrow, path, badge, axes, dash, line, dot, rect, note };
export const W = 900;
export const f2 = (v) => +v.toFixed(2);

export const poly = (pts, fill = 'none', stroke = C.ink, w = 3) =>
  `<polygon points="${pts.map((p) => p.map(f2).join(',')).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
export const polyline = (pts, stroke = C.ink, w = 3, extra = '') =>
  `<polyline points="${pts.map((p) => p.map(f2).join(',')).join(' ')}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
export const circle = (cx, cy, r, fill = 'none', stroke = C.ink, w = 3) =>
  `<circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
// Point at math angle a (degrees, anticlockwise from +x) on a circle; screen y points down.
export const pol = (cx, cy, r, a) => [cx + r * Math.cos((a * Math.PI) / 180), cy - r * Math.sin((a * Math.PI) / 180)];
// Arc from math angle a0 to a1 (a1 > a0, anticlockwise on screen).
export function arc(cx, cy, r, a0, a1, col = C.rust, w = 3) {
  const p0 = pol(cx, cy, r, a0), p1 = pol(cx, cy, r, a1);
  const large = a1 - a0 > 180 ? 1 : 0;
  return `<path d="M${f2(p0[0])},${f2(p0[1])} A${r},${r} 0 ${large} 0 ${f2(p1[0])},${f2(p1[1])}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
}
// Filled wedge for an angle.
export function wedge(cx, cy, r, a0, a1, fill = C.cream, stroke = C.olive) {
  const p0 = pol(cx, cy, r, a0), p1 = pol(cx, cy, r, a1);
  const large = a1 - a0 > 180 ? 1 : 0;
  return `<path d="M${f2(cx)},${f2(cy)} L${f2(p0[0])},${f2(p0[1])} A${r},${r} 0 ${large} 0 ${f2(p1[0])},${f2(p1[1])} Z" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
}
// Small square right-angle mark at corner P, with unit directions u and v (screen vectors).
export function rightMark(P, u, v, s = 16, col = C.ink) {
  const a = [P[0] + u[0] * s, P[1] + u[1] * s], b = [P[0] + (u[0] + v[0]) * s, P[1] + (u[1] + v[1]) * s], c = [P[0] + v[0] * s, P[1] + v[1] * s];
  return polyline([a, b, c], col, 2.5);
}
export const unit = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
export const label = (x, y, s, o = {}) => t(x, y, s, { size: 18, weight: 700, anchor: 'middle', ...o });
export const fig = (name, after, svgText, alt, caption) => ({ name, after, svg: svgText, alt, caption });
// A rounded text box centred at (cx, cy).
export const box = (cx, cy, w, h, lines, { fill = '#ffffff', edge = C.panelEdge, size = 18, weight = 700, color = C.ink } = {}) => {
  const lh = size * 1.3;
  const top = cy - ((lines.length - 1) * lh) / 2 + size * 0.34;
  return `<rect x="${f2(cx - w / 2)}" y="${f2(cy - h / 2)}" rx="12" width="${w}" height="${h}" fill="${fill}" stroke="${edge}" stroke-width="2.5"/>` +
    lines.map((s, i) => t(cx, top + i * lh, s, { size, weight, anchor: 'middle', fill: color })).join('');
};
