// Cambridge IGCSE Mathematics 0580 exponential growth and decay: the notes' 1800 x 1.12^n passes 3000 at n = 5.
import { C, S, fig, t, plane, curve, dash, dot, halo, steps, ck, clip } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-exponential-growth-and-decay';
export const needles = ['1800 × 1.12', '2832', '3172'];
const V = (n) => 1800 * 1.12 ** n;
ck(Math.round(V(4)), 2832); ck(Math.round(V(5)), 3172); ck(V(4) < 3000 ? 1 : 0, 1); ck(V(5) > 3000 ? 1 : 0, 1);
const g = plane({ ox: 90, oy: 430, sx: 78, sy: 0.085, xmin: 0, xmax: 6, ymin: 0, ymax: 4000, lx: 1, ly: 1000, gx: 1, gy: 500, xl: 'n (periods)', yl: 'V', size: 16, xlx: 14 });
const X = g.X, Y = g.Y;
const o = [g.svg];
o.push(dash(X(0), Y(3000), X(6), Y(3000), C.tealDark, 3));
o.push(curve(V, 0, 6, X, Y, C.rust, { step: 0.02, w: 4 }));
o.push(g.lab);
o.push(dot(X(4), Y(V(4)), C.mustard, 8), dot(X(5), Y(V(5)), C.mustard, 8), dot(X(0), Y(1800), C.mustard, 8));
o.push(halo(X(4) + 4, Y(V(4)) + 34, 'n = 4: 2832', { size: 17, weight: 700, anchor: 'middle' }));
o.push(halo(X(5) - 12, Y(V(5)) - 22, 'n = 5: 3172', { size: 17, weight: 700, anchor: 'end' }));
o.push(halo(X(0) + 14, Y(1800) + 34, 'start 1800', { size: 17, weight: 700, anchor: 'start' }));
o.push(halo(X(1.3), Y(3000) - 12, 'target 3000', { size: 17, weight: 700, anchor: 'start', fill: C.tealDark }));
o.push(steps(600, 120, 270, 'V = 1800 × 1.12ⁿ', [
  ['n = 4: 2832', {}], ['n = 5: 3172', {}], ['3000 lies between them,', { size: 17 }], ['so it is passed after', { size: 17 }], ['5 years.', { weight: 700, fill: C.rust }],
], { size: 20 }).svg);
export const figures = [fig('01-passes-three-thousand', '## Step 3: when does it pass a value?',
  S(500, 'When does 1800 × 1.12ⁿ pass 3000?', o.join('\n')),
  'A growth curve V = 1800 × 1.12 to the power n starting at 1800, with a dashed line at 3000. At n = 4 the value is 2832, below 3000, and at n = 5 it is 3172, above 3000, so 3000 is passed after 5 years.',
  'V = 1800 × 1.12ⁿ passes 3000 between n = 4 (2832) and n = 5 (3172), so after 5 years.')];
