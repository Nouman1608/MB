// IB AA 2.14: f(x) = x^2 + 2x, x >= -1 and its inverse f^-1(x) = -1 + sqrt(x + 1), x >= -1 (notes self-test Q7-8).
import { C, S, ibfig, t, dot, halo, steps, ck, near, ok, curve, frame, line, sup } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-2-14';
const f = (x) => x * x + 2 * x, fi = (x) => -1 + Math.sqrt(x + 1);
ck(f(-1), -1);                                    // vertex (-1, -1) since f(x) = (x + 1)^2 - 1, so k = -1
for (const x of [-1, -0.5, 0, 1, 1.4]) { near(fi(f(x)), x, 1e-12); ck(f(x), (x + 1) ** 2 - 1); }
for (const x of [-1, 0, 3, 5]) near(f(fi(x)), x, 1e-12);
// reflection in y = x: (p, q) on f  <=>  (q, p) on f^-1
for (const p of [-1, 0, 0.5, 1]) near(fi(f(p)), p, 1e-12);
ck(f(1), 3); near(fi(3), 1, 1e-12);
const s = 64;
const gp = frame({ ox: 198, oy: 440, sx: s, sy: s, xmin: -2, xmax: 5, ymin: -2, ymax: 5, lx: 1, ly: 1 });
const { X, Y } = gp;
const o = [gp.base];
const xe = fi(5) // f reaches 5 at x = -1 + sqrt(6)
const xr = -1 + Math.sqrt(6); near(f(xr), 5, 1e-9);
o.push(gp.clipped(
  line(X(-2), Y(-2), X(5), Y(5), C.muted, 2.5).replace('/>', ' stroke-dasharray="8 6"/>') +
  curve(f, -2, -1, X, Y, '#aab7b5', { w: 3, step: 0.01 }).replace('<path', '<path stroke-dasharray="5 6"') +
  curve(f, -1, xr, X, Y, C.tealDark, { w: 4.5, step: 0.01 }) +
  curve(fi, -1, 5, X, Y, C.rust, { w: 4.5, step: 0.01 })));
o.push(dot(X(-1), Y(-1), C.mustard, 8));
o.push(dot(X(1), Y(3), C.mustard, 7), dot(X(3), Y(1), C.mustard, 7));
o.push(gp.labels);
o.push(line(X(-0.88), Y(-1.04), X(0.1), Y(-1.04), C.ink, 1.5), halo(X(0.14), Y(-1.04) + 5, '(−1, −1)', { size: 15, weight: 700, anchor: 'start' }));
o.push(halo(X(1) - 12, Y(3) - 6, '(1, 3)', { size: 15, weight: 700, anchor: 'end' }));
o.push(halo(X(3) + 12, Y(1) + 20, '(3, 1)', { size: 15, weight: 700 }));
o.push(halo(X(0.45), Y(4.6), 'f', { size: 20, weight: 700, fill: C.tealDark, anchor: 'end' }));
o.push(halo(X(4.9), Y(1.85), 'f' + sup('−1', 0.75), { size: 24, weight: 700, fill: C.rust, anchor: 'end' }));
o.push(halo(X(4.3), Y(4.5), 'y = x', { size: 17, fill: C.muted, anchor: 'end' }));
o.push(steps(535, 130, 335, 'f(x) = x² + 2x, x ≥ −1', [
  ['f(x) = (x + 1)² − 1, so k = −1', { size: 16 }],
  ['f⁻¹(x) = −1 + √(x + 1), x ≥ −1', { size: 16, weight: 700, fill: C.rust }],
  ['The graphs of f and f⁻¹ are', { size: 16 }],
  ['reflections in y = x.', { size: 16 }],
  ['(p, q) on f gives (q, p) on f⁻¹.', { size: 16 }],
  ['Dotted: the part of x² + 2x', { size: 16, fill: C.muted }],
  ['removed by the restriction.', { size: 16, fill: C.muted }],
], { size: 17 }).svg);
export const figures = [ibfig('01-restricted-inverse', '## Inverse functions and domain restrictions',
  S(615, 'A restricted quadratic and its inverse', o.join('\n')),
  'Graph on equal axes of f(x) = x² + 2x for x ≥ −1 with vertex (−1, −1), its inverse f⁻¹(x) = −1 + √(x + 1), and the dashed line y = x. The two curves are reflections in y = x, shown by the points (1, 3) on f and (3, 1) on the inverse.',
  'f(x) = x² + 2x for x ≥ −1 and f⁻¹(x) = −1 + √(x + 1), x ≥ −1: reflections of each other in y = x.')];
