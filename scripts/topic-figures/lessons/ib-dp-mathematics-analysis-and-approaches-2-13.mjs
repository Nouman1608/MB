// IB AA 2.13: oblique asymptote of y = (x^2 - 5x + 2)/(x + 1) (notes self-test Q4-5).
import { C, S, ibfig, t, dot, halo, steps, ck, near, ok, curve, frame, lineXY, dash } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-2-13';
const f = (x) => (x * x - 5 * x + 2) / (x + 1);
// division: x^2 - 5x + 2 = (x + 1)(x - 6) + 8
for (const x of [-4, -2.5, 0, 1, 3.7, 8]) { ck((x + 1) * (x - 6) + 8, x * x - 5 * x + 2); near(f(x), x - 6 + 8 / (x + 1), 1e-9); }
// right of x = -1 the remainder term is positive: curve above y = x - 6; left of -1 below; never meets it
for (const x of [-0.9, 0, 3, 20]) ok(f(x) > x - 6);
for (const x of [-1.1, -3, -30]) ok(f(x) < x - 6);
for (let x = -50; x < 50; x += 0.37) ok(Math.abs(x + 1) < 1e-9 || f(x) - (x - 6) !== 0);
const s = 21;
const gp = frame({ ox: 190, oy: 320, sx: s, sy: s, xmin: -6, xmax: 9, ymin: -14, ymax: 10, lx: 2, ly: 2, gx: 1, gy: 1, skipX: [], skipY: [] });
const { X, Y } = gp;
const o = [gp.base];
const asy = (x1, y1, x2, y2, col) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="2.5" stroke-dasharray="9 6"/>`;
o.push(gp.clipped(
  asy(X(-1), Y(-14), X(-1), Y(10), C.rust) + lineXY(gp, 1, -6, C.rust, 2.5, undefined, undefined, '9 6') +
  curve(f, -6, -1.03, X, Y, C.tealDark, { w: 4.5, step: 0.01 }) + curve(f, -0.97, 9, X, Y, C.tealDark, { w: 4.5, step: 0.01 })));
o.push(gp.labels);
o.push(halo(X(-1) - 8, Y(8.5), 'x = −1', { size: 16, weight: 700, fill: C.rust, anchor: 'end' }));
o.push(halo(X(4.5), Y(-1.5) + 30, 'y = x − 6', { size: 16, weight: 700, fill: C.rust }));
o.push(halo(X(0.7), Y(9.3), 'y = f(x)', { size: 16, weight: 700, fill: C.tealDark }));
o.push(steps(520, 130, 360, 'f(x) = (x² − 5x + 2)/(x + 1)', [
  ['x² − 5x + 2 = (x + 1)(x − 6) + 8', { size: 16 }],
  ['so f(x) = x − 6 + 8/(x + 1).', { size: 16 }],
  ['Vertical asymptote: x = −1.', { size: 16, weight: 700 }],
  ['Oblique asymptote: y = x − 6.', { size: 16, weight: 700 }],
  ['For x > −1, 8/(x + 1) > 0, so the', { size: 16 }],
  ['curve lies above y = x − 6.', { size: 16 }],
  ['The remainder 8 ≠ 0, so the curve', { size: 16 }],
  ['never meets the oblique asymptote.', { size: 16 }],
], { size: 17 }).svg);
export const figures = [ibfig('01-oblique-asymptote', '## Quadratic over linear: the oblique asymptote',
  S(660, 'Quadratic over linear: an oblique asymptote', o.join('\n')),
  'Graph of y = (x² − 5x + 2)/(x + 1) on equal axes with the vertical asymptote x = −1 and the oblique asymptote y = x − 6, both dashed. The right-hand branch lies above the oblique asymptote and the left-hand branch below it; the curve never meets either line.',
  'y = (x² − 5x + 2)/(x + 1) = x − 6 + 8/(x + 1): asymptotes x = −1 and y = x − 6; for x > −1 the curve is above the oblique asymptote.')];
