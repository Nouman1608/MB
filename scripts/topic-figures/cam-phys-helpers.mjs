// Helpers shared by the Cambridge A Level Physics (9702) revision-notes figure scripts.
export * from './oxa-phys-helpers.mjs';
import { C, poly, ray, t, rt, line, dot, circ, rect } from './oxa-phys-helpers.mjs';

// map data coords to pixels: P(ox,oy,sx,sy) -> (x,y) => [px,py]   (y up)
export const P = (ox, oy, sx, sy) => (x, y) => [ox + x * sx, oy - y * sy];
// polyline of f over [a,b] using mapper m
export const fcurve = (f, a, b, m, col = C.rust, w = 4.5, n = 160, ymax = Infinity) => {
  const pts = [];
  for (let i = 0; i <= n; i++) { const x = a + ((b - a) * i) / n, y = f(x); if (y <= ymax && y >= -ymax) pts.push(m(x, y)); }
  return poly(pts, col, w);
};
// short arrow head placed on a polyline at index i (points along the line direction)
export const headOn = (pts, i, col = C.ink, len = 16) => {
  const [x1, y1] = pts[i - 1], [x2, y2] = pts[i];
  const d = Math.hypot(x2 - x1, y2 - y1) || 1;
  const ux = (x2 - x1) / d, uy = (y2 - y1) / d;
  return ray(x2 - ux * len, y2 - uy * len, x2 + ux * 2, y2 + uy * 2, col, 3);
};
// trace a field line of point charges (list of {x,y,q}) from a seed, direction sgn (+1 follow E, -1 against), until it leaves box or nears a charge
export function traceLine(charges, x0, y0, sgn, box, step = 3, maxN = 900) {
  const E = (x, y) => { let ex = 0, ey = 0; for (const c of charges) { const dx = x - c.x, dy = y - c.y, r2 = dx * dx + dy * dy, r = Math.sqrt(r2); ex += c.q * dx / (r2 * r); ey += c.q * dy / (r2 * r); } const m = Math.hypot(ex, ey) || 1; return [sgn * ex / m, sgn * ey / m]; };
  const pts = [[x0, y0]]; let x = x0, y = y0;
  for (let i = 0; i < maxN; i++) {
    const [a1, b1] = E(x, y), [a2, b2] = E(x + a1 * step / 2, y + b1 * step / 2), [a3, b3] = E(x + a2 * step / 2, y + b2 * step / 2), [a4, b4] = E(x + a3 * step, y + b3 * step);
    x += step * (a1 + 2 * a2 + 2 * a3 + a4) / 6; y += step * (b1 + 2 * b2 + 2 * b3 + b4) / 6;
    if (x < box[0] || x > box[2] || y < box[1] || y > box[3]) { pts.push([x, y]); break; }
    if (charges.some((c) => Math.hypot(x - c.x, y - c.y) < 15)) { pts.push([x, y]); break; }
    pts.push([x, y]);
  }
  return pts;
}
// charge symbol: circle with + or -
export const chg = (x, y, q, r = 15) => circ(x, y, r, q > 0 ? C.rust : C.blue, C.ink, 2.5) + t(x, y + 7, q > 0 ? '+' : '−', { size: 22, weight: 700, anchor: 'middle', fill: '#fff' });
export const clipBox = (x, y, w, h, body, id) => `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${body}</g>`;
// axes with the x title placed below the tick labels (no clash with ticks) and y title above the axis
export const ax = (x0, y0, w, h, xl, yl, o = {}) => [
  `<line x1="${x0}" y1="${y0}" x2="${x0 + w}" y2="${y0}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`,
  `<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - h}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`,
  t(x0 + w, y0 + (o.dy ?? 56), xl, { size: 18, weight: 700, anchor: 'end' }),
  t(x0 - 14, y0 - h - 14, yl, { size: 18, weight: 700, anchor: 'start' }),
].join('');
// cubic Bezier points
export const bez = (p0, p1, p2, p3, n = 40) => {
  const pts = [];
  for (let i = 0; i <= n; i++) { const u = i / n, v = 1 - u; pts.push([v ** 3 * p0[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u ** 3 * p3[0], v ** 3 * p0[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u ** 3 * p3[1]]); }
  return pts;
};
// a polyline with an arrowhead at its middle
export const arrowLine = (pts, col = C.ink, w = 2.5, len = 14) => poly(pts, col, w) + headOn(pts, Math.floor(pts.length / 2) + 1, col, len);
