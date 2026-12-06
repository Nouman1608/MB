// IB AA 1.14 roots of complex numbers: the cube roots of 27 (notes' self-test 9), equal axes.
import { C, S, ibfig, t, line, dash, dot, halo, panel, ck, near, ok, frame, arc, pol, deg } from './_ib-aa-c1.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-1-14';
const n = 3, r = Math.cbrt(27); ck(r, 3);
const roots = [0, 1, 2].map((k) => { const a = (2 * k * Math.PI) / n; return [r * Math.cos(a), r * Math.sin(a), a]; });
near(roots[0][0], 3, 1e-12); near(roots[1][0], -3 / 2, 1e-12); near(roots[1][1], (3 * Math.sqrt(3)) / 2, 1e-12); near(roots[2][1], -(3 * Math.sqrt(3)) / 2, 1e-12);
for (const [x, y] of roots) { // z^3 = 27: modulus cubed 27, argument tripled is a multiple of 2pi
  near(Math.hypot(x, y) ** 3, 27, 1e-9); near(Math.cos(3 * Math.atan2(y, x)), 1, 1e-9); near(Math.sin(3 * Math.atan2(y, x)), 0, 1e-9); }
near(roots.reduce((s, q) => s + q[0], 0), 0, 1e-12); near(roots.reduce((s, q) => s + q[1], 0), 0, 1e-12);
const u = 50;
const g = frame({ ox: 330, oy: 330, sx: u, sy: u, xmin: -5, xmax: 4.5, ymin: -4, ymax: 4, lx: 1, ly: 1, xl: 'Re', yl: 'Im' });
const { X, Y } = g;
const o = [g.base];
o.push(`<circle cx="${X(0)}" cy="${Y(0)}" r="${r * u}" fill="none" stroke="${C.tealDark}" stroke-width="2.5" stroke-dasharray="7 6"/>`);
o.push(`<path d="M${X(roots[0][0])},${Y(roots[0][1])}L${X(roots[1][0])},${Y(roots[1][1])}L${X(roots[2][0])},${Y(roots[2][1])}Z" fill="${C.tealLight}" fill-opacity="0.8" stroke="${C.tealDark}" stroke-width="3" stroke-linejoin="round"/>`);
for (const q of roots) o.push(dash(X(0), Y(0), X(q[0]), Y(q[1]), C.muted, 2.5));
o.push(arc(X(0), Y(0), 0.8 * u, 0, 120, C.rust, 3.5));
for (const q of roots) o.push(dot(X(q[0]), Y(q[1]), C.mustard, 9));
o.push(g.labels);
for (const a of [60]) { const p = pol(X(0), Y(0), 0.8 * u + 24, a); o.push(halo(X(0.95), Y(0.45), '2π/3', { size: 16, weight: 700, fill: C.rust, anchor: 'start' })); }
o.push(halo(X(3) + 12, Y(0) - 14, '3', { size: 19, weight: 700 }));
o.push(halo(X(-1.5) - 14, Y(roots[1][1]) - 4, '−3/2 + (3√3/2)i', { size: 17, weight: 700, anchor: 'end' }));
o.push(halo(X(-1.5) - 14, Y(roots[2][1]) + 14, '−3/2 − (3√3/2)i', { size: 17, weight: 700, anchor: 'end' }));
const px = 590;
o.push(panel(px, 120, 290, 330, '#ffffff'));
o.push(t(px + 20, 152, 'Solve z³ = 27', { size: 19, weight: 700, fill: C.tealDark }));
['z = 3 cis(2kπ/3), k = 0, 1, 2', 'Modulus of each root: 3', 'Angle between roots: 2π/3', 'The roots form a regular triangle', 'Sum of the roots = 0'].forEach((s, i) => o.push(t(px + 20, 192 + i * 36, s, { size: 16 })));
o.push(`<circle cx="${px + 28}" cy="400" r="8" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2"/>`, t(px + 46, 406, 'the three roots', { size: 16 }));
export const figures = [ibfig('01-cube-roots-of-27', '## Roots of complex numbers',
  S(580, 'The cube roots of 27', o.join('\n')),
  'Argand diagram on equal axes showing the three solutions of z³ = 27 as the corners of a regular triangle on a circle of radius 3: the roots 3, −3/2 + (3√3/2)i and −3/2 − (3√3/2)i. The angle between consecutive roots is 2π/3.',
  'The solutions of z³ = 27 are 3, −3/2 + (3√3/2)i and −3/2 − (3√3/2)i: three points of modulus 3, 2π/3 apart, forming a regular triangle.')];
