// Figure for Edexcel IAL Maths YMA01 P4, Coordinate geometry: the notes' domain and range example, x = 1 - 2 cos t, y = 3 sin^2 t, 0 <= t <= pi.
import { C, W, fig, eq, t, arrow, line, dot, curve, clip, dash, halo, pw } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-p4-coordinate-geometry';

function arch() {
  const px = (tt) => 1 - 2 * Math.cos(tt), py = (tt) => 3 * Math.sin(tt) ** 2;
  eq(px(0), -1); eq(+px(Math.PI).toFixed(9), 3); eq(+py(Math.PI / 2).toFixed(9), 3);
  const cart = (x) => 3 - (3 * (1 - x) ** 2) / 4;
  for (const tt of [0.3, 1, 2, 2.9]) eq(+cart(px(tt)).toFixed(9), +py(tt).toFixed(9));
  eq(cart(-1), 0); eq(cart(3), 0); eq(cart(1), 3);
  const x0 = 300, y0 = 450, sx = 100, sy = 80;
  const X = (x) => x0 + x * sx, Y = (y) => y0 - y * sy;
  const o = [];
  o.push(arrow(X(-1.9), Y(0), X(4.2), Y(0), { w: 3 }));
  o.push(arrow(X(0), Y(-1.5), X(0), Y(4.1), { w: 3 }));
  o.push(t(X(4.2), Y(0) + 34, 'x', { size: 22, weight: 700, anchor: 'end' }));
  o.push(t(X(0) + 14, Y(4.1) + 6, 'y', { size: 22, weight: 700 }));
  o.push(curve(cart, -1, 3, X, Y, C.rust, { w: 5, step: 0.01 }));
  o.push(dot(X(-1), Y(0), C.mustard, 10), dot(X(3), Y(0), C.mustard, 10), dot(X(1), Y(3), C.mustard, 9));
  o.push(halo(X(-1) - 14, Y(0) + 34, 't = 0', { size: 19, weight: 700, anchor: 'end' }));
  o.push(halo(X(3) + 14, Y(0) + 34, 't = π', { size: 19, weight: 700 }));
  o.push(halo(X(1), Y(3) - 18, 't = π/2', { size: 19, weight: 700, anchor: 'middle' }));
  // domain bracket under the axis
  const by = Y(0) + 92;
  o.push(line(X(-1), by, X(3), by, C.tealDark, 3), line(X(-1), by - 8, X(-1), by + 8, C.tealDark, 3), line(X(3), by - 8, X(3), by + 8, C.tealDark, 3));
  o.push(dash(X(-1), Y(0) + 8, X(-1), by - 8, C.tealDark, 1.5), dash(X(3), Y(0) + 8, X(3), by - 8, C.tealDark, 1.5));
  o.push(t(X(1), by + 32, 'domain −1 ≤ x ≤ 3', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  // range bracket to the left of the y axis
  const rx = X(-1.55);
  o.push(line(rx, Y(0), rx, Y(3), C.olive, 3), line(rx - 8, Y(0), rx + 8, Y(0), C.olive, 3), line(rx - 8, Y(3), rx + 8, Y(3), C.olive, 3));
  o.push(dash(rx + 8, Y(3), X(1) - 14, Y(3), C.olive, 1.5));
  o.push(t(rx - 14, Y(1.5) - 12, 'range', { size: 20, weight: 700, anchor: 'end', fill: C.olive }));
  o.push(t(rx - 14, Y(1.5) + 14, '0 ≤ y ≤ 3', { size: 20, weight: 700, anchor: 'end', fill: C.olive }));
  o.push(t(650, 170, 'x = 1 − 2 cos t,', { size: 20, weight: 700 }));
  o.push(t(650, 202, pw('y = 3 sin^2 t'), { size: 20, weight: 700 }));
  o.push(t(650, 234, '0 ≤ t ≤ π', { size: 20 }));
  o.push(t(650, 290, 'As cos t falls from', { size: 18, fill: C.muted }));
  o.push(t(650, 314, '1 to −1, x rises', { size: 18, fill: C.muted }));
  o.push(t(650, 338, 'from −1 to 3.', { size: 18, fill: C.muted }));
  o.push(t(650, 386, 'Eliminating t:', { size: 18, fill: C.muted }));
  o.push(t(650, 418, pw('y = 3 − 3(1 − x)^2/4'), { size: 19, weight: 700, fill: C.rust }));
  return fig(660, 'Domain and range of a parametric curve', o.join('\n'));
}

export const figures = [
  { name: '01-domain-and-range', after: '## Domain and range', svg: arch(),
    alt: 'The parametric curve x = 1 − 2 cos t, y = 3 sin² t for 0 ≤ t ≤ π: an arch from (−1, 0) at t = 0, through (1, 3) at t = π/2, to (3, 0) at t = π. Its cartesian equation is y = 3 − 3(1 − x)²/4, with domain −1 ≤ x ≤ 3 and range 0 ≤ y ≤ 3.',
    caption: 'x = 1 − 2 cos t, y = 3 sin²t for 0 ≤ t ≤ π: the domain is −1 ≤ x ≤ 3 and the range is 0 ≤ y ≤ 3.' },
];
