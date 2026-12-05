// Cambridge IGCSE Mathematics 0580 gradient of linear graphs: the notes' (Extended) points (-4, 3) and (2, -9), m = -2.
import { edge } from './_cim-edge.mjs';
import { C, S, fig, t, plane, line, dash, dot, halo, steps, ck } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-gradient-of-linear-graphs';
export const needles = ['(-4, 3) and (2, -9)'];
const P = [-4, 3], Q = [2, -9];
const run = Q[0] - P[0], rise = Q[1] - P[1]; ck(run, 6); ck(rise, -12); ck(rise / run, -2);
const g = plane({ ox: 330, oy: 260, sx: 36, sy: 22, xmin: -6, xmax: 4, ymin: -11, ymax: 6, lx: 1, ly: 2, gx: 1, gy: 1, size: 15, labels: false });
const X = g.X, Y = g.Y;
const o = [g.svg];
const f = (x) => P[1] + (-2) * (x - P[0]);
o.push(line(X(-5), Y(f(-5)), X(2.3), Y(f(2.3)), C.rust, 4));
o.push(dash(X(-4), Y(3), X(2), Y(3), C.tealDark, 3), dash(X(2), Y(3), X(2), Y(-9), C.tealDark, 3));
o.push(edge({ X, Y, xmin: -6, xmax: 4, ymin: -11, ymax: 6, ly: 2 }));
o.push(dot(X(-4), Y(3), C.mustard, 8), dot(X(2), Y(-9), C.mustard, 8));
o.push(halo(X(-2), Y(3) - 12, 'run = 6', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(halo(X(2) + 12, Y(-3) + 6, 'rise = −12', { size: 17, weight: 700, anchor: 'start', fill: C.tealDark }));
o.push(halo(X(-4) - 14, Y(3) + 26, '(−4, 3)', { size: 17, weight: 700, anchor: 'end' }));
o.push(halo(X(2) + 18, Y(-9) - 8, '(2, −9)', { size: 17, weight: 700, anchor: 'start' }));
o.push(steps(600, 130, 270, 'Gradient', [
  ['m = (y₂ − y₁) / (x₂ − x₁)', { size: 17 }],
  ['(−4, 3) and (2, −9):', { size: 17 }],
  ['m = (−9 − 3) / (2 − (−4))', { size: 17 }], ['= −12 / 6', { size: 17 }], ['= −2', { weight: 700, fill: C.rust }],
  ['Falls right: negative.', { size: 16, fill: C.muted }],
], { size: 19 }).svg);
export const figures = [fig('01-gradient-from-coordinates', '## Extended: gradient from two coordinates',
  S(560, 'Gradient from two coordinates', o.join('\n')),
  'A line through (−4, 3) and (2, −9) with a gradient triangle showing a run of 6 and a rise of −12. The gradient is (−9 − 3) / (2 − (−4)) = −12 / 6 = −2.',
  'The line through (−4, 3) and (2, −9): m = (−9 − 3) / (2 − (−4)) = −12 / 6 = −2.')];
