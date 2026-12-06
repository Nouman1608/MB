// IB AA 4.10 regression of x on y: notes' mini-example 2, y = 2x - 3 and x = 0.4y + 2 meet at the mean point (4, 5).
import { C, S, ibfig, t, dot, halo, steps, ck, near, frame, lineXY, dash } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-4-10';
// y on x: y = 2x - 3.  x on y: x = 0.4y + 2  =>  y = 2.5x - 5
const a = 2, b = -3, cc = 0.4, d = 2;
const xbar = (cc * b + d) / (1 - cc * a); ck(xbar, 4);
const ybar = a * xbar + b; ck(ybar, 5);
ck(cc * ybar + d, xbar);
ck(1 / cc, 2.5); ck(-d / cc, -5);
ck(0.2 * xbar, 0.8); // 0.2x = 0.8
const g = frame({ ox: 70, oy: 462, sx: 38, sy: 38, xmin: 0, xmax: 8, ymin: -2, ymax: 9, lx: 1, ly: 1 });
const { X, Y } = g;
let o = g.base;
o += g.clipped(lineXY(g, a, b, C.tealDark, 4) + lineXY(g, 1 / cc, -d / cc, C.rust, 4)
  + dash(X(xbar), Y(0), X(xbar), Y(ybar), C.muted, 2) + dash(X(0), Y(ybar), X(xbar), Y(ybar), C.muted, 2));
o += dot(X(xbar), Y(ybar), C.mustard, 8) + g.labels;
o += halo(X(3.85), Y(5.35), '(4, 5)', { size: 18, weight: 700, anchor: 'end' });
o += halo(X(5.0), Y(8.3), 'x on y', { size: 17, weight: 700, fill: C.rust, anchor: 'end' });
o += halo(X(5.35), Y(4.7), 'y on x', { size: 17, weight: 700, fill: C.tealDark });
o += steps(430, 130, 440, 'Mean point from two lines', [
  ['y on x:  y = 2x − 3', { size: 17, fill: C.tealDark, weight: 700 }],
  ['x on y:  x = 0.4y + 2', { size: 17, fill: C.rust, weight: 700 }],
  ['x = 0.4(2x − 3) + 2 = 0.8x + 0.8', { size: 17 }],
  ['0.2x = 0.8, so x̄ = 4', { size: 17 }],
  ['ȳ = 2(4) − 3 = 5', { size: 17 }],
  ['Mean point (4, 5)', { size: 18, weight: 700 }],
  ['Both gradients are positive, matching r > 0.', { size: 16, fill: C.muted }],
], { size: 18 }).svg;
export const figures = [ibfig('01-mean-point', '## Worked example 2: a Paper 1 question with no technology',
  S(585, 'Two regression lines meet at the mean point', o),
  'Graph of the lines y = 2x − 3 (y on x) and x = 0.4y + 2 (x on y), drawn on equal axes. Both slope upwards and cross at the mean point (4, 5), found by substituting one equation into the other.',
  'y = 2x − 3 and x = 0.4y + 2 cross at the mean point (4, 5).')];
