// Cambridge IGCSE Mathematics 0580 equations of linear graphs: the notes' example through (0, 5) and (2, -1).
import { edge } from './_cim-edge.mjs';
import { C, S, fig, t, plane, line, dash, dot, halo, steps, ck, near } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-equations-of-linear-graphs';
export const needles = ['(0, 5) and (2, –1)', 'y = –3x + 5'];
const P = [0, 5], Q = [2, -1];
const c = P[1], m = (Q[1] - P[1]) / (Q[0] - P[0]); ck(c, 5); ck(m, -3);
const f = (x) => m * x + c; ck(f(Q[0]), Q[1]);
const g = plane({ ox: 160, oy: 330, sx: 50, sy: 30, xmin: -2, xmax: 4, ymin: -3, ymax: 8, lx: 1, ly: 1, size: 15, labels: false });
const X = g.X, Y = g.Y;
const o = [g.svg];
o.push(line(X(-0.9), Y(f(-0.9)), X(2.6), Y(f(2.6)), C.rust, 4));
// gradient triangle: run 2 to the right along y = 5, then rise -6 down to (2, -1)
o.push(dash(X(0), Y(5), X(2), Y(5), C.tealDark, 3), dash(X(2), Y(5), X(2), Y(-1), C.tealDark, 3));
o.push(edge({ X, Y, xmin: -2, xmax: 4, ymin: -3, ymax: 8 }));
o.push(dot(X(0), Y(5), C.mustard, 8), dot(X(2), Y(-1), C.mustard, 8));
o.push(halo(X(1), Y(5) + 28, 'run = 2', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(halo(X(2) + 12, Y(2) + 6, 'rise = −6', { size: 17, weight: 700, anchor: 'start', fill: C.tealDark }));
o.push(halo(X(0) + 16, Y(5) - 16, '(0, 5)', { size: 17, weight: 700, anchor: 'start' }));
o.push(halo(X(2) + 18, Y(-1) + 6, '(2, −1)', { size: 17, weight: 700, anchor: 'start' }));
o.push(steps(520, 120, 350, 'Equation from a graph', [
  ['Line through (0, 5) and (2, −1)', { size: 17 }],
  ['c = 5 (the y-intercept)', { weight: 700 }], ['m = −6/2 = −3', { weight: 700 }],
  ['y = mx + c', { fill: C.muted }], ['y = −3x + 5', { weight: 700, fill: C.rust }],
], { size: 20 }).svg);
export const figures = [fig('01-equation-from-graph', '## Core: finding the equation from a graph',
  S(470, 'Finding the equation of a line from its graph', o.join('\n')),
  'A straight line through (0, 5) and (2, −1). A gradient triangle shows a run of 2 and a rise of −6, so the gradient is −3, the y-intercept is 5, and the equation is y = −3x + 5.',
  'A line through (0, 5) and (2, −1): c = 5, m = −6/2 = −3, so y = −3x + 5.')];
