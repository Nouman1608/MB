// Cambridge IGCSE Mathematics 0580 graphs of functions: the notes' y = x^2 - 3x with the line y = 2x - 2 for x^2 - 5x + 2 = 0.
import { C, S, fig, t, plane, curve, line, dot, halo, steps, ck, near, clip } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-graphs-of-functions';
export const needles = ['x² − 5x + 2 = 0', 'y = 2x − 2'];
const f = (x) => x * x - 3 * x, L = (x) => 2 * x - 2;
for (const x of [-2, 0.3, 1, 4.4]) near(f(x) - L(x), x * x - 5 * x + 2, 1e-9);
const r1 = (5 - Math.sqrt(17)) / 2, r2 = (5 + Math.sqrt(17)) / 2;
near(f(r1), L(r1), 1e-9); near(f(r2), L(r2), 1e-9); near(r1 * r1 - 5 * r1 + 2, 0, 1e-9);
const g = plane({ ox: 120, oy: 380, sx: 52, sy: 20, xmin: -1, xmax: 6, ymin: -4, ymax: 14, lx: 1, ly: 2, gx: 1, gy: 2, size: 15 });
const X = g.X, Y = g.Y;
const o = [g.svg];
o.push(clip(X(-1), Y(14), 7 * 52, 18 * 20, curve(f, -1, 6, X, Y, C.rust, { step: 0.02 }) + line(X(-1), Y(L(-1)), X(6), Y(L(6)), C.tealDark, 4)));
o.push(g.lab);
o.push(dot(X(r1), Y(f(r1)), C.mustard, 8), dot(X(r2), Y(f(r2)), C.mustard, 8));
o.push(halo(X(1.5), Y(-3.2), 'y = x² − 3x', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(halo(X(5.85), Y(L(5.85)) + 50, 'y = 2x − 2', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(steps(500, 110, 370, 'Solving x² − 5x + 2 = 0', [
  ['Graph of y = x² − 3x is drawn.', { size: 17 }],
  ['Add 2x − 2 to both sides:', { size: 17 }],
  ['x² − 3x = 2x − 2', { weight: 700 }],
  ['Draw the line y = 2x − 2.', { weight: 700, fill: C.tealDark }],
  ['Read the x-coordinates of the', { size: 17 }], ['crossings (the marked points).', { size: 17 }],
  ['Check: (x² − 3x) − (2x − 2) = x² − 5x + 2', { size: 15, fill: C.muted }],
], { size: 19 }).svg);
export const figures = [fig('01-solve-graphically-line', '## Step 3: solving equations graphically',
  S(500, 'Solving a quadratic by drawing a line', o.join('\n')),
  'The curve y = x² − 3x and the straight line y = 2x − 2 drawn on the same axes, crossing at two marked points. The x-coordinates of the crossings solve x² − 5x + 2 = 0.',
  'To solve x² − 5x + 2 = 0 from the graph of y = x² − 3x, add 2x − 2 to both sides to get x² − 3x = 2x − 2, then draw y = 2x − 2 and read the x-coordinates of the crossings.')];
