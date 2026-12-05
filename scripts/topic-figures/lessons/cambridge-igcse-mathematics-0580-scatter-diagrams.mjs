// Cambridge IGCSE Mathematics 0580 scatter diagrams: the notes' small reminder, line of best fit through (10, 78) and (24, 34), reading at x = 17 gives 56.
import { C, S, fig, t, plane, line, dash, dot, halo, steps, ck } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-scatter-diagrams';
export const needles = ['(10, 78)', '(24, 34)', '56'];
const P = [10, 78], Q = [24, 34], x0 = 17;
const y0 = P[1] + (Q[1] - P[1]) * (x0 - P[0]) / (Q[0] - P[0]); ck(y0, 56); ck((P[1] + Q[1]) / 2, 56); ck((P[0] + Q[0]) / 2, 17);
const g = plane({ ox: 80, oy: 445, sx: 16, sy: 3.5, xmin: 0, xmax: 28, ymin: 0, ymax: 90, lx: 4, ly: 10, gx: 4, gy: 10, size: 15 });
const X = g.X, Y = g.Y;
const o = [g.svg];
o.push(line(X(P[0]), Y(P[1]), X(Q[0]), Y(Q[1]), C.rust, 4));
o.push(dash(X(x0), Y(0), X(x0), Y(y0), C.tealDark, 3), dash(X(x0), Y(y0), X(0), Y(y0), C.tealDark, 3));
o.push(g.lab);
o.push(dot(X(P[0]), Y(P[1]), C.mustard, 8), dot(X(Q[0]), Y(Q[1]), C.mustard, 8), dot(X(x0), Y(y0), C.tealLight, 8));
o.push(halo(X(P[0]) + 14, Y(P[1]) - 8, '(10, 78)', { size: 17, weight: 700, anchor: 'start' }));
o.push(halo(X(Q[0]), Y(Q[1]) + 32, '(24, 34)', { size: 17, weight: 700, anchor: 'middle' }));
o.push(halo(X(x0) + 14, Y(y0) - 12, '(17, 56)', { size: 17, weight: 700, anchor: 'start', fill: C.tealDark }));
o.push(steps(560, 180, 310, 'Reading from the line', [
  ['Line: (10, 78) to (24, 34)', { size: 17 }],
  ['x = 17 is halfway: 10 to 24', { size: 17 }],
  ['y is halfway: 78 to 34', { size: 17 }],
  ['Reading at x = 17: 56', { weight: 700, fill: C.rust }],
], { size: 20 }).svg);
export const figures = [fig('01-reading-from-the-line', '## Interpolation and extrapolation',
  S(495, 'Estimating y from a line of best fit', o.join('\n')),
  'A graph with a ruled line of best fit running from the point (10, 78) down to the point (24, 34). A reading line goes up from x = 17 to the line and across to the y-axis at 56.',
  'A line of best fit through (10, 78) and (24, 34): for x = 17, halfway between 10 and 24, the reading is halfway between 78 and 34, which is 56.')];
