// IB AA 2.16: y = |f(x)| for f(x) = x^2 - 9 (notes self-test Q2): negative part reflected in the x-axis, minimum (0, -9) -> maximum (0, 9).
import { C, S, ibfig, t, dot, halo, steps, ck, near, ok, curve, frame, line } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-2-16';
const f = (x) => x * x - 9, a = (x) => Math.abs(f(x));
ck(f(0), -9); ck(a(0), 9); ck(f(3), 0); ck(f(-3), 0);
for (let x = -5; x <= 5; x += 0.05) { ok(a(x) >= 0); ck(a(x), f(x) >= 0 ? f(x) : -f(x)); }
// local maximum of |f| inside (-3, 3) is at x = 0 (value 9)
for (let x = -2.9; x <= 2.9; x += 0.1) ok(a(x) <= 9 + 1e-12);
const gp = frame({ ox: 270, oy: 360, sx: 46, sy: 16, xmin: -5, xmax: 5, ymin: -12, ymax: 16, lx: 1, ly: 4 });
const { X, Y } = gp;
const o = [gp.base];
const dashedPath = curve(f, -3, 3, X, Y, '#8a96a8', { w: 3.5, step: 0.01 }).replace('<path', '<path stroke-dasharray="7 6"');
o.push(gp.clipped(
  dashedPath +
  curve(f, -5, -3, X, Y, C.tealDark, { w: 4.5, step: 0.01 }) + curve(f, 3, 5, X, Y, C.tealDark, { w: 4.5, step: 0.01 }) +
  curve(a, -3, 3, X, Y, C.rust, { w: 4.5, step: 0.01 })));
o.push(dot(X(0), Y(-9), '#ffffff', 8), dot(X(0), Y(9), C.mustard, 8), dot(X(-3), Y(0), C.mustard, 7), dot(X(3), Y(0), C.mustard, 7));
o.push(gp.labels);
o.push(halo(X(0) + 14, Y(9) - 8, 'maximum (0, 9)', { size: 17, weight: 700, fill: C.rust }));
o.push(halo(X(0) + 18, Y(-9) + 6, 'minimum (0, −9) of f', { size: 16, weight: 700, fill: '#5a6678' }));
o.push(halo(X(-2.9), Y(14), 'y = |f(x)|', { size: 17, weight: 700, fill: C.tealDark }));
o.push(steps(535, 130, 335, 'f(x) = x² − 9', [
  ['Keep the parts of f on or', { size: 16 }],
  ['above the x-axis (teal).', { size: 16 }],
  ['Reflect the part below the', { size: 16 }],
  ['axis in the x-axis (orange).', { size: 16 }],
  ['Minimum (0, −9) of f becomes', { size: 16, weight: 700 }],
  ['the local maximum (0, 9).', { size: 16, weight: 700 }],
  ['Dashed grey: f where it is below', { size: 15, fill: C.muted }],
  ['the axis, before reflecting.', { size: 15, fill: C.muted }],
], { size: 17 }).svg);
export const figures = [ibfig('01-modulus-reflection', '### y = |f(x)|: reflect what is below the axis',
  S(600, 'y = |f(x)|: reflect the part below the axis', o.join('\n')),
  'Graph of y = |f(x)| for f(x) = x² − 9. Outside −3 to 3 the curve is f itself. Between −3 and 3 the part of f below the x-axis, shown dashed with its minimum (0, −9), is reflected in the x-axis, giving a local maximum at (0, 9).',
  'For f(x) = x² − 9, y = |f(x)| reflects the part below the x-axis, so the minimum (0, −9) becomes the local maximum (0, 9).')];
