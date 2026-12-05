// Cambridge IGCSE Mathematics 0580 proportion: the notes' quick example y proportional to 1/x^2, y = 5 when x = 4.
import { C, S, fig, t, plane, curve, dot, halo, steps, ck, near, clip, sup } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'igcse-mathematics-0580-proportion';
export const needles = ['5 = k/16', 'k = 80'];
const k = 5 * 4 ** 2; ck(k, 80);
const f = (x) => k / (x * x);
ck(f(2), 20); ck(f(4), 5); near(f(10), 0.8, 1e-12);
const g = plane({ ox: 80, oy: 440, sx: 34, sy: 14, xmin: 0, xmax: 12, ymin: 0, ymax: 25, lx: 2, ly: 5, gx: 2, gy: 5, size: 15 });
const X = g.X, Y = g.Y;
const o = [g.svg];
o.push(clip(X(0), Y(25), 12 * 34, 25 * 14, curve(f, 1.8, 12, X, Y, C.rust, { step: 0.02 })));
o.push(g.lab);
[[2, 20], [4, 5], [10, 0.8]].forEach(([x, y]) => o.push(dot(X(x), Y(y), C.mustard, 8)));
o.push(halo(X(2) + 16, Y(20) - 4, '(2, 20)', { size: 17, weight: 700, anchor: 'start' }));
o.push(halo(X(4) + 14, Y(5) - 14, '(4, 5)', { size: 17, weight: 700, anchor: 'start' }));
o.push(halo(X(10), Y(0.8) - 20, '(10, 0.8)', { size: 17, weight: 700, anchor: 'middle' }));
o.push(`<text x="${X(5.2)}" y="${Y(14)}" font-size="22" font-weight="700" fill="${C.rust}">y = 80/x${sup('2')}</text>`);
o.push(steps(520, 120, 360, 'y ∝ 1/x², y = 5 at x = 4', [
  ['5 = k/16, so k = 80', {}],
  ['y = 80/x²', { weight: 700 }],
  ['x = 2: y = 80/4 = 20', {}],
  ['y = 0.8: x² = 80/0.8 = 100,', { size: 17 }], ['so x = 10', { size: 17 }],
], { size: 20 }).svg);
export const figures = [fig('01-inverse-square-example', '### The method, every time',
  S(520, 'An inverse square proportion', o.join('\n')),
  'The graph of y = 80/x² through the points (2, 20), (4, 5) and (10, 0.8). Starting from y proportional to 1/x² with y = 5 when x = 4: 5 = k/16 so k = 80, giving y = 20 when x = 2 and x = 10 when y = 0.8.',
  'If y ∝ 1/x² and y = 5 when x = 4, then k = 80 and y = 80/x²: when x = 2, y = 20; when y = 0.8, x = 10.')];
