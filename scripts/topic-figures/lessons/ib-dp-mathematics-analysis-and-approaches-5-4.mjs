// IB AA 5.4 tangents and normals: the notes' mini-example, normal to y = 3x^2 - x^3 at x = 1.
import { C, S, ibfig, t, line, dash, dot, halo, steps, ck, near, curve, frame, lineXY, rightMark, sp } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-5-4';
const f = (x) => 3 * x * x - x ** 3, df = (x) => 6 * x - 3 * x * x;
const x1 = 1, y1 = f(x1), m = df(x1), mn = -1 / m;
ck(y1, 2); ck(m, 3); near(mn, -1 / 3, 1e-12); ck(m * mn, -1);
// normal: y - 2 = -(1/3)(x - 1)  ->  x + 3y - 7 = 0
const c = y1 + 1 / 3 * 0 - mn * x1; // intercept of normal: y = mn x + c
ck(1 + 3 * y1 - 7, 0); ck(mn * x1 + c, y1);
for (const x of [-0.5, 0, 2, 3]) ck(x + 3 * (mn * x + c) - 7, 0);
const ct = y1 - m * x1; ck(ct, -1); // tangent y = 3x - 1
const g = frame({ ox: 100, oy: 435, sx: 70, sy: 70, xmin: -1, xmax: 4, ymin: -1, ymax: 4.5, lx: 1, ly: 1 });
const { X, Y } = g;
const o = [g.base];
o.push(g.clipped(curve(f, -1, 4, X, Y, C.tealDark, { w: 4.5 }) + lineXY(g, m, ct, C.rust, 3.5) + lineXY(g, mn, c, C.blue, 3.5)));
o.push(dot(X(x1), Y(y1), C.mustard, 8));
o.push(g.labels);
o.push(halo(X(1) - 8, Y(2.45), 'P(1, 2)', { size: 18, weight: 700, anchor: 'end' }));
o.push(halo(X(3.95), Y(4.22), 'y = 3x² − x³', { size: 17, weight: 700, fill: C.tealDark, anchor: 'end' }));
o.push(halo(X(0.4), Y(-0.5) + 6, 'tangent, m = 3', { size: 16, weight: 700, fill: C.rust }));
o.push(halo(X(1.05), Y(1.15), 'normal: −1/3', { size: 16, weight: 700, fill: C.blue }));
o.push(steps(520, 110, 360, 'Normal at x = 1', [
  ['y(1) = 3 − 1 = 2, so P = (1, 2)', { size: 17 }],
  ['dy/dx = 6x − 3x², so m = 3', { size: 17 }],
  ['Normal gradient −1/3', { size: 17, weight: 700 }],
  ['y − 2 = −(1/3)(x − 1)', { size: 17 }],
  ['3y − 6 = −x + 1', { size: 17 }],
  ['x + 3y − 7 = 0', { size: 18, weight: 700, fill: C.blue }],
], { size: 18 }).svg);
export const figures = [ibfig('01-tangent-normal', '## The standard method',
  S(550, 'Tangent and normal to y = 3x² − x³ at x = 1', o.join('\n')),
  'Graph of y = 3x² − x³ with the point P(1, 2). The tangent at P has gradient 3 and the normal has gradient −1/3, drawn on equal axes so they look perpendicular. The normal is x + 3y − 7 = 0.',
  'The curve y = 3x² − x³ at P(1, 2): tangent gradient 3, normal gradient −1/3, normal x + 3y − 7 = 0.')];
