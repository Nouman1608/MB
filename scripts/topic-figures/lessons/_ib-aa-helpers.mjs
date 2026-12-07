// Shared helpers for the IB DP Mathematics: Analysis and Approaches revision-notes figures.
// Graph frames put tick labels on the frame edge so no curve crosses them; every figure recomputes its numbers with ck()/near().
import { C, S, fig, t, tl, plane, curve, clip, line, dash, dot, halo, steps, ck, near, ok, f2, rect, panel, arrow, path, polyline, poly, circle, pol, arc, wedge, fits, tw, along, key, box, conn, frac, label, mid, dist, unit, rightMark, tick, rad, deg, W, eqrow, sup, angMark, vlabel, badge } from './_igcse-maths-cam-helpers.mjs';
export { C, S, fig, t, tl, plane, curve, clip, line, dash, dot, halo, steps, ck, near, ok, f2, rect, panel, arrow, path, polyline, poly, circle, pol, arc, wedge, fits, tw, along, key, box, conn, frac, label, mid, dist, unit, rightMark, tick, rad, deg, W, eqrow, sup, angMark, vlabel, badge };

const fmt = (v) => String(Math.round(v * 100) / 100).replace('-', '−');

/**
 * Framed Cartesian plane with tick labels on the frame edge (bottom and left), light grid and axes through the origin.
 * Returns { X, Y, base (grid+frame+axes: draw first), labels (edge tick labels + axis names: draw last), clipped(inner) }.
 * sx, sy are pixel-per-unit; pass the same value for equal scales.  skipX/skipY: tick values to omit.
 */
export function frame({ ox, oy, sx, sy, xmin, xmax, ymin, ymax, lx = 1, ly = 1, gx = lx, gy = ly, xl = 'x', yl = 'y', size = 15, skipX = [], skipY = [] }) {
  const X = (x) => ox + x * sx, Y = (y) => oy - y * sy;
  const x0 = X(xmin), x1 = X(xmax), yt = Y(ymax), yb = Y(ymin);
  let s = rect(x0, yt, x1 - x0, yb - yt, '#ffffff', C.panelEdge, 2);
  for (let v = Math.ceil(xmin / gx) * gx; v <= xmax + 1e-9; v += gx) s += `<line x1="${f2(X(v))}" y1="${f2(yt)}" x2="${f2(X(v))}" y2="${f2(yb)}" stroke="#d9e2e1" stroke-width="1.5"/>`;
  for (let v = Math.ceil(ymin / gy) * gy; v <= ymax + 1e-9; v += gy) s += `<line x1="${f2(x0)}" y1="${f2(Y(v))}" x2="${f2(x1)}" y2="${f2(Y(v))}" stroke="#d9e2e1" stroke-width="1.5"/>`;
  if (ymin <= 0 && ymax >= 0) s += `<line x1="${f2(x0)}" y1="${f2(Y(0))}" x2="${f2(x1)}" y2="${f2(Y(0))}" stroke="${C.ink}" stroke-width="2.5"/>`;
  if (xmin <= 0 && xmax >= 0) s += `<line x1="${f2(X(0))}" y1="${f2(yt)}" x2="${f2(X(0))}" y2="${f2(yb)}" stroke="${C.ink}" stroke-width="2.5"/>`;
  let lab = '';
  for (let v = Math.ceil(xmin / lx) * lx; v <= xmax + 1e-9; v += lx) if (!skipX.includes(Math.round(v * 100) / 100)) lab += t(f2(X(v)), yb + 22, fmt(v), { size, anchor: 'middle' });
  for (let v = Math.ceil(ymin / ly) * ly; v <= ymax + 1e-9; v += ly) if (!skipY.includes(Math.round(v * 100) / 100)) lab += t(x0 - 10, f2(Y(v) + 5), fmt(v), { size, anchor: 'end' });
  lab += t(f2(x1 + 10), f2(yb + 22), xl, { size: 19, weight: 700, italic: true });
  lab += t(f2(x0 - 10), f2(yt - 12), yl, { size: 19, weight: 700, anchor: 'end', italic: true });
  const clipped = (inner) => clip(x0, yt, x1 - x0, yb - yt, inner);
  return { X, Y, base: s, labels: lab, clipped, box: { x0, x1, yt, yb }, xmin, xmax, ymin, ymax };
}

/** a line y = m x + c across the frame's x-range, clipped by the frame */
export const lineXY = (g, m, c, col = C.rust, w = 4, xmin = g.xmin, xmax = g.xmax, dashed = '') => {
  const a = Math.max(xmin, g.xmin), b = Math.min(xmax, g.xmax);
  return `<line x1="${f2(g.X(a))}" y1="${f2(g.Y(m * a + c))}" x2="${f2(g.X(b))}" y2="${f2(g.Y(m * b + c))}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dashed ? ` stroke-dasharray="${dashed}"` : ''}/>`;
};
/** closed filled region under y=f(x) between a and b (down to y=base), as a closed path */
export function area(f, a, b, g, fill, { base = 0, step = 0.02, edge = 'none', f2g = null } = {}) {
  let d = `M${f2(g.X(a))},${f2(g.Y(f2g ? f2g(a) : base))}`;
  for (let x = a; x <= b + 1e-9; x += step) d += `L${f2(g.X(x))},${f2(g.Y(f(x)))}`;
  d += `L${f2(g.X(b))},${f2(g.Y(f(b)))}`;
  if (f2g) { for (let x = b; x >= a - 1e-9; x -= step) d += `L${f2(g.X(x))},${f2(g.Y(f2g(x)))}`; d += 'Z'; }
  else d += `L${f2(g.X(b))},${f2(g.Y(base))}Z`;
  return `<path d="${d}" fill="${fill}" stroke="${edge}" stroke-width="1.5" stroke-linejoin="round"/>`;
}
/** legible superscripts for a text string: pw('x^2 + 3x^(-1)') */
export const sp = (s, size = 0.78) => s.replace(/\^\(([^)]*)\)/g, (m, a) => `<tspan dy="-0.42em" font-size="${size}em">${a}</tspan><tspan dy="0.42em">&#8203;</tspan>`).replace(/\^([−\-]?[0-9a-z]+)/g, (m, a) => `<tspan dy="-0.42em" font-size="${size}em">${a}</tspan><tspan dy="0.42em">&#8203;</tspan>`);
export const ibfig = (name, after, svgText, alt, caption) => fig(name, after, svgText, alt, caption);
