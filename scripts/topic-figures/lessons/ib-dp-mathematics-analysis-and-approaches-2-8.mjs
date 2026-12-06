// IB AA 2.8 reciprocal and rational functions: the notes' sketch example y = (x + 6)/(x - 2).
import { C, S, ibfig, t, dash, dot, halo, steps, ck, frame, curve } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-2-8';
const f = (x) => (x + 6) / (x - 2);
const a = 1, b = 6, c = 1, d = -2;
ck(-d / c, 2); ck(a / c, 1); ck(f(0), b / d); ck(f(0), -3); ck(f(-b / a), 0);
ck(f(-10) - 1, 8 / (-10 - 2)); // y = 1 + 8/(x - 2)
for (let x = -10; x <= 1.9; x += 0.1) if (!(f(x) < 1)) throw new Error('left branch above y=1');
for (let x = 2.1; x <= 8; x += 0.1) if (!(f(x) > 1)) throw new Error('right branch below y=1');
const g = frame({ ox: 320, oy: 325, sx: 25, sy: 25, xmin: -10, xmax: 8, ymin: -8, ymax: 8, lx: 2, ly: 2, gx: 1, gy: 1 });
const { X, Y } = g;
const o = [g.base];
o.push(dash(X(2), Y(8), X(2), Y(-8), C.rust, 3), dash(X(-10), Y(1), X(8), Y(1), C.rust, 3));
o.push(g.clipped(curve(f, -10, 1.8, X, Y, C.tealDark, { w: 4.5, step: 0.02 }) + curve(f, 2.2, 8, X, Y, C.tealDark, { w: 4.5, step: 0.02 })));
o.push(dot(X(0), Y(-3), C.mustard, 8), dot(X(-6), Y(0), C.mustard, 8));
o.push(g.labels);
o.push(halo(X(2) - 8, Y(7.3), 'x = 2', { size: 16, weight: 700, fill: C.rust, anchor: 'end' }));
o.push(halo(X(-9.8), Y(1) - 8, 'y = 1', { size: 16, weight: 700, fill: C.rust }));
o.push(halo(X(-6), Y(-1.9), '(−6, 0)', { size: 16, weight: 700, anchor: 'middle' }));
o.push(halo(X(-0.7), Y(-3) + 6, '(0, −3)', { size: 16, weight: 700, anchor: 'end' }));
o.push(steps(570, 125, 310, 'y = (x + 6)/(x − 2)', [
  ['Asymptotes x = 2 and y = 1', { size: 16 }],
  ['Intercepts (0, −3) and (−6, 0)', { size: 16 }],
  ['Both intercepts are left of x = 2', { size: 16 }],
  ['and below y = 1, so one branch is', { size: 16 }],
  ['bottom-left and one is top-right', { size: 16 }],
], { size: 17 }).svg);
export const figures = [ibfig('01-rational-sketch', '## Worked example 1: a full sketch',
  S(560, 'Sketching a rational function', o.join('\n')),
  'Graph of y = (x + 6)/(x − 2) with dashed asymptotes x = 2 and y = 1. One branch lies bottom-left through (−6, 0) and (0, −3) and the other lies top-right.',
  'y = (x + 6)/(x − 2): asymptotes x = 2 and y = 1, intercepts (0, −3) and (−6, 0); branches bottom-left and top-right.')];
