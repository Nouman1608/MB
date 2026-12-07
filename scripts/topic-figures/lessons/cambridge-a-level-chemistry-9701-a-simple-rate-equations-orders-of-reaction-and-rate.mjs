// Figure for Cambridge A Level Chemistry 9701, Rate equations and orders: graph shapes (notes table).
import { C, t, tc, arrow, finish, rect, poly } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-simple-rate-equations-orders-of-reaction-and-rate';
function plot(o, x0, y0, w, h, f, xl, yl, col) {
  o.push(arrow(x0, y0, x0 + w, y0, { w: 3 })); o.push(arrow(x0, y0, x0, y0 - h, { w: 3 }));
  const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push([+(x0 + u * (w - 12)).toFixed(1), +(y0 - f(u) * (h - 14)).toFixed(1)]); }
  o.push(poly(pts, { stroke: col, w: 4.5 }));
  o.push(tc(x0 + w / 2, y0 + 24, xl, { size: 14.5 }));
  o.push(`<text x="${x0 - 14}" y="${y0 - h / 2}" font-size="14.5" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 ${x0 - 14} ${y0 - h / 2})">${yl}</text>`);
}
function fig() {
  const o = [];
  const cols = [['Zero order', C.blue], ['First order', C.tealDark], ['Second order', C.rust]];
  cols.forEach((c, i) => { const x = 50 + i * 275; o.push(rect(x, 105, 255, 410, '#ffffff', C.panelEdge, 2.5, 14)); o.push(tc(x + 127, 140, c[0], { size: 20, weight: 700, fill: c[1] })); });
  const A = [(u) => 1 - 0.9 * u, (u) => Math.exp(-3 * u), (u) => 1 / (1 + 6 * u)];
  const R = [() => 0.55, (u) => u, (u) => u * u];
  const notes1 = ['straight line, negative gradient', 'curve, constant half-life', 'curve, half-lives increase'];
  const notes2 = ['horizontal line', 'straight line through origin', 'upward curve through origin'];
  cols.forEach((c, i) => {
    const x = 50 + i * 275;
    plot(o, x + 52, 270, 185, 100, A[i], 'time', '[A]', c[1]); o.push(tc(x + 127, 316, notes1[i], { size: 14, fill: C.muted }));
    plot(o, x + 52, 460, 185, 100, R[i], '[A]', 'rate', c[1]); o.push(tc(x + 127, 506, notes2[i], { size: 14, fill: C.muted }));
  });
  return finish(o, 520, 'Graph shapes for zero, first and second order', ['Rate at any time = gradient of the tangent to the concentration–time curve; initial rate = gradient of the tangent at t = 0. The curves are sketches of the shapes, not data.']);
}
export const figures = [{ name: '01-graph-shapes', after: '## Reading graphs', svg: fig(),
  alt: 'Six sketch graphs. Concentration against time: zero order is a straight line with negative gradient, first order is a curve with constant half-life, second order is a curve with increasing half-lives. Rate against concentration: zero order is a horizontal line, first order a straight line through the origin, second order an upward curve through the origin.',
  caption: 'Graph shapes: [A] against time (top) and rate against [A] (bottom) for zero, first and second order.' }];
