// Cambridge IGCSE Mathematics 0580 parallel lines: the notes' reminder, parallel to y = -3x + 2 through (2, 1) gives y = -3x + 7.
import { edge } from './_cim-edge.mjs';
import { along, C, S, fig, t, plane, line, dot, halo, steps, ck, clip } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-parallel-lines';
export const needles = ['y = -3x + 2', '(2, 1)', 'y = -3x + 7'];
const m = -3, c0 = 2, P = [2, 1];
const c = P[1] - m * P[0]; ck(c, 7);
ck(m * P[0] + c, P[1]); ck(m * P[0] + c0 === P[1] ? 1 : 0, 0); // the point is on the new line, not the original
const f0 = (x) => m * x + c0, f1 = (x) => m * x + c;
const g = plane({ ox: 120, oy: 346, sx: 50, sy: 24, xmin: -1, xmax: 5, ymin: -5, ymax: 9, lx: 1, ly: 2, gx: 1, gy: 1, size: 15, labels: false });
const X = g.X, Y = g.Y;
const o = [g.svg];
o.push(clip(X(-1), Y(9), 6 * 50, 14 * 24, line(X(-1), Y(f0(-1)), X(5), Y(f0(5)), C.tealDark, 4) + line(X(0), Y(f1(0)), X(5), Y(f1(5)), C.rust, 4)));
o.push(edge({ X, Y, xmin: -1, xmax: 5, ymin: -5, ymax: 9, ly: 2 }));
o.push(dot(X(P[0]), Y(P[1]), C.mustard, 8));
o.push(halo(X(P[0]) + 14, Y(P[1]) - 8, '(2, 1)', { size: 17, weight: 700, anchor: 'start' }));
o.push(halo(X(0.85), Y(f1(0.85)) - 4 - 14, 'y = −3x + 7', { size: 17, weight: 700, anchor: 'start', fill: C.rust }));
o.push(along([X(0.7), Y(f0(0.7))], [X(2.1), Y(f0(2.1))], 'y = −3x + 2', 16, [X(4), Y(-2)], { size: 17, weight: 700, fill: C.tealDark }));
o.push(steps(450, 130, 420, 'Parallel to y = −3x + 2', [
  ['Through (2, 1), same m = −3', {}],
  ['y = −3x + c', {}],
  ['1 = −6 + c, so c = 7', {}],
  ['y = −3x + 7', { weight: 700, fill: C.rust }],
  ['Check: x = 2 gives y = −6 + 7 = 1', { size: 17, fill: C.muted }],
], { size: 20 }).svg);
export const figures = [fig('01-parallel-line-through-a-point', '## Finding the equation of a parallel line',
  S(520, 'Equation of a parallel line', o.join('\n')),
  'Two parallel lines with gradient −3: y = −3x + 2 and y = −3x + 7. The second passes through the point (2, 1): substituting gives 1 = −6 + c, so c = 7.',
  'The line parallel to y = −3x + 2 through (2, 1) has the same gradient −3: 1 = −6 + c, so c = 7 and y = −3x + 7.')];
