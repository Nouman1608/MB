// IB AA 1.7: the notes' hidden quadratic, 4^x - 6 x 2^x + 8 = 0 with u = 2^x, roots x = 1 and x = 2.
import { C, S, ibfig, t, dot, halo, steps, ck, near, ok, curve, frame, sp1, xTitle } from './_ib-aa-s18.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-1-7';
const f = (x) => 4 ** x - 6 * 2 ** x + 8;
ck(f(1), 0); ck(f(2), 0); ok(f(1.5) < 0 && f(0) > 0 && f(2.5) > 0);
for (let u = -3; u <= 9; u += 0.5) near((u - 2) * (u - 4), u * u - 6 * u + 8, 1e-12);
for (const x of [0, 0.5, 1, 1.7, 2, 2.4]) near(4 ** x, (2 ** x) ** 2, 1e-9);
const g = frame({ ox: 100, oy: 389, sx: 120, sy: 22, xmin: -0.5, xmax: 2.75, ymin: -2, ymax: 12, lx: 0.5, ly: 2, xl: '', yl: 'y' });
const { X, Y } = g;
const o = [g.base, g.clipped(curve(f, -0.5, 2.75, X, Y, C.rust, { w: 4.5, step: 0.01 }))];
o.push(dot(X(1), Y(0), C.mustard, 9), dot(X(2), Y(0), C.mustard, 9));
o.push(g.labels, xTitle(g, 'x'));
o.push(halo(X(1) - 10, Y(-1.1), 'x = 1', { size: 19, weight: 700, anchor: 'end' }));
o.push(halo(X(2) + 10, Y(-1.1), 'x = 2', { size: 19, weight: 700 }));
o.push(halo(X(0.12), Y(10.6), `y = 4${sp1('x')} − 6 × 2${sp1('x')} + 8`, { size: 19, weight: 700, fill: C.rust }));
o.push(steps(560, 125, 320, 'Quadratic in a power', [
  [`4${sp1('x')} − 6 × 2${sp1('x')} + 8 = 0`, { size: 18 }], [`Let u = 2${sp1('x')}`, { size: 18 }],
  ['(u − 2)(u − 4) = 0', { size: 18 }], ['u = 2 or u = 4', { size: 18 }], ['x = 1 or x = 2', { size: 19, weight: 700, fill: C.rust }],
], { size: 18 }).svg);
export const figures = [ibfig('01-hidden-quadratic', '## Solving exponential equations',
  S(520, 'A quadratic hiding in an exponential equation', o.join('\n')),
  'Graph of y = 4^x − 6 × 2^x + 8, which crosses the x-axis at x = 1 and x = 2. These are the two solutions of 4^x − 6 × 2^x + 8 = 0, found by letting u = 2^x and solving (u − 2)(u − 4) = 0.',
  'The curve y = 4ˣ − 6 × 2ˣ + 8 meets the x-axis at x = 1 and x = 2, the solutions found with u = 2ˣ.')];
