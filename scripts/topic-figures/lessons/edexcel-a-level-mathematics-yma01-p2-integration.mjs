// Figure for Edexcel IAL Maths YMA01 P2, Integration: the notes' area example, y = x^2 - 3x between x = 0 and x = 4.
import { C, W, fig, eq, t, arrow, line, dot, curve, clip, dash, halo, poly, rect, pw } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-p2-integration';

function areas() {
  const f = (x) => x * x - 3 * x;
  const F = (x) => x ** 3 / 3 - 1.5 * x * x;
  eq(F(3) - F(0), -9 / 2); eq(F(4) - F(3), 11 / 6); eq(9 / 2 + 11 / 6, 19 / 3); eq(F(4) - F(0), -8 / 3);
  eq(f(3), 0);
  const x0 = 130, y0 = 340, sx = 150, sy = 46;
  const X = (x) => x0 + x * sx, Y = (y) => y0 - y * sy;
  const o = [];
  const pts = (a, b) => { const p = []; for (let x = a; x <= b + 1e-9; x += 0.02) p.push([X(x), Y(f(x))]); return p; };
  o.push(poly([[X(0), Y(0)], ...pts(0, 3)], 'none', 0, C.cream));
  o.push(poly([[X(3), Y(0)], ...pts(3, 4), [X(4), Y(0)]], 'none', 0, C.tealLight));
  o.push(arrow(X(-0.5), Y(0), X(4.5), Y(0), { w: 3 }));
  o.push(arrow(X(0), Y(-3.2), X(0), Y(5), { w: 3 }));
  o.push(t(X(4.5), Y(0) - 12, 'x', { size: 22, weight: 700, anchor: 'end' }));
  o.push(t(X(0) + 14, Y(5) + 8, 'y', { size: 22, weight: 700 }));
  o.push(curve(f, 0, 4.15, X, Y, C.rust, { w: 5 }));
  o.push(dot(X(3), Y(0), C.mustard, 9));
  o.push(t(X(3) - 8, Y(0) - 16, 'x = 3', { size: 19, weight: 700, anchor: 'end' }));
  o.push(dash(X(4), Y(0), X(4), Y(f(4)), C.ink, 2));
  o.push(t(X(4) + 8, Y(0) + 26, 'x = 4', { size: 19, weight: 700 }));
  o.push(t(X(1.5), Y(-1.1), '9/2', { size: 24, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(X(3.65), Y(0.8), '11/6', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(rect(40, 510, 22, 22, C.cream, C.ink, 2, 4));
  o.push(t(74, 528, 'below the axis: ∫ from 0 to 3 gives −9/2, so this piece has area 9/2', { size: 19 }));
  o.push(rect(40, 548, 22, 22, C.tealLight, C.ink, 2, 4));
  o.push(t(74, 566, 'above the axis: ∫ from 3 to 4 gives 11/6', { size: 19 }));
  o.push(t(40, 618, 'Total area = 9/2 + 11/6 = 19/3.', { size: 22, weight: 700, fill: C.tealDark }));
  o.push(t(40, 654, 'A single integral from 0 to 4 would give −8/3, which is not an area.', { size: 19 }));
  return fig(690, pw('Area between y = x^2 − 3x and the x-axis'), o.join('\n'), 'x = 0 to x = 4; split at the root x = 3');
}

export const figures = [
  { name: '01-split-at-the-root', after: '## Areas and the sign of the integral', svg: areas(),
    alt: 'The curve y = x² − 3x from x = 0 to x = 4, crossing the x-axis at x = 3. The region below the axis from 0 to 3 has area 9/2 and the region above the axis from 3 to 4 has area 11/6, so the total area is 19/3. A single integral from 0 to 4 would give −8/3.',
    caption: 'The area between y = x² − 3x and the x-axis from 0 to 4 is split at x = 3: 9/2 + 11/6 = 19/3.' },
];
