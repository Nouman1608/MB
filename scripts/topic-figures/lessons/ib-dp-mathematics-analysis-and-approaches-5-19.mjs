// IB AA 5.19: Maclaurin polynomials for ln(1 + x) (x, then + -x^2/2, then + x^3/3) and the interval -1 < x <= 1 where the series is valid.
import { C, S, ibfig, t, line, dash, halo, steps, ck, near, curve, frame, key, rect } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-5-19';
const f = (x) => Math.log(1 + x);
const P1 = (x) => x, P2 = (x) => x - x * x / 2, P3 = (x) => x - x * x / 2 + x ** 3 / 3, P4 = (x) => P3(x) - x ** 4 / 4;
// Maclaurin coefficients f^(n)(0)/n!: 0, 1, -1/2, 1/3, -1/4 (independent check by finite differences of the exact derivatives)
const dn = [(x) => Math.log(1 + x), (x) => 1 / (1 + x), (x) => -1 / (1 + x) ** 2, (x) => 2 / (1 + x) ** 3, (x) => -6 / (1 + x) ** 4];
const fact = [1, 1, 2, 6, 24];
const co = dn.map((d, n) => d(0) / fact[n]);
[0, 1, -1 / 2, 1 / 3, -1 / 4].forEach((c, i) => near(co[i], c, 1e-12, 'coefficient ' + i));
for (const x of [0.05, -0.05, 0.1]) { near(P4(x), f(x), Math.abs(x) ** 5 / 5 * 1.1 + 1e-12); }
near(f(3), Math.log(4), 1e-12);
const g = frame({ ox: 240, oy: 340, sx: 140, sy: 55, xmin: -1, xmax: 3, ymin: -3, ymax: 3, lx: 1, ly: 1 });
const { X, Y } = g;
const o = [g.base];
// band for -1 < x <= 1 (closed rectangle drawn over the grid, under the curves)
o.push(`<path d="M${X(-1)},${Y(3)}L${X(1)},${Y(3)}L${X(1)},${Y(-3)}L${X(-1)},${Y(-3)}Z" fill="${C.cream}" fill-opacity="0.6" stroke="none"/>`);
o.push(g.clipped(
  curve(P1, -1, 3, X, Y, C.muted, { w: 3, dashed: '8 6' }) + curve(P2, -1, 3, X, Y, C.blue, { w: 3.5 }) + curve(P3, -1, 3, X, Y, C.rust, { w: 3.5 }) + curve(f, -0.97, 3, X, Y, C.tealDark, { w: 5.5, step: 0.01 })));
o.push(g.labels);
o.push(dash(X(1), Y(3), X(1), Y(-3), C.olive, 2));
o.push(halo(X(1.1), Y(-2.15), 'outside −1 &lt; x ≤ 1 the', { size: 15, weight: 700, fill: C.olive }), halo(X(1.1), Y(-2.65), 'series is not valid', { size: 15, weight: 700, fill: C.olive }));
o.push(key(40, 104, [[C.tealDark, 'ln(1 + x)'], [C.muted, 'x'], [C.blue, 'x − x²/2'], [C.rust, 'x − x²/2 + x³/3']], { size: 15 }));
o.push(key(40, 130, [[C.cream, 'shaded band: −1 &lt; x ≤ 1, where the series is valid']], { size: 15 }));
o.push(steps(40, 550, 820, 'ln(1 + x) = x − x²/2 + x³/3 − x⁴/4 + …', [
  ['Near x = 0 each extra term hugs ln(1 + x) more closely; the series is valid for −1 &lt; x ≤ 1.', { size: 16 }],
], { size: 18 }).svg);
export const figures = [ibfig('01-ln-series', '## The five standard expansions and where they are valid',
  S(660, 'Maclaurin series for ln(1 + x) and where it is valid', o.join('\n')),
  'Graph of y = ln(1 + x) with the polynomials x, x − x²/2 and x − x²/2 + x³/3 from its Maclaurin series. They follow the curve closely near x = 0 within the shaded band −1 < x ≤ 1 and move away from it outside the band, for example at x = 3.',
  'The terms of ln(1 + x) = x − x²/2 + x³/3 − … approximate the curve near 0; the series is valid only for −1 < x ≤ 1.')];
