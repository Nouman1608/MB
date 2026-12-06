// IB AA 2.1 straight lines: the notes' quick example, through (4, -3) perpendicular to 2x - 7y = 1.
import { C, S, ibfig, t, line, dot, halo, steps, ck, near, frame, lineXY, rightMark } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-2-1';
// line 1: 2x - 7y = 1  -> y = (2/7)x - 1/7 ; perpendicular through (4,-3): 7x + 2y = 7(4) + 2(-3) = 22
const m1 = 2 / 7, c1 = -1 / 7;
const rhs = 7 * 4 + 2 * -3; ck(rhs, 22);
const m2 = -7 / 2, c2 = 11; // 7x + 2y = 22
ck(m1 * m2, -1); near(-2 / -7, m1, 1e-12); // gradient from general form -a/b
ck(m2 * 4 + c2, -3); // passes through (4, -3)
for (const x of [-2, 0, 1, 3, 6]) { ck(7 * x + 2 * (m2 * x + c2) - 22, 0); ck(2 * x - 7 * (m1 * x + c1), 1); }
// intersection (only for the right-angle mark)
const det = 2 * 2 + 7 * 7, xi = (1 * 2 + 7 * 22) / det, yi = (2 * 22 - 7 * 1) / det;
ck(2 * xi - 7 * yi, 1); ck(7 * xi + 2 * yi, 22);
const g = frame({ ox: 160, oy: 305, sx: 45, sy: 45, xmin: -2, xmax: 6, ymin: -5, ymax: 4, lx: 1, ly: 1 });
const { X, Y } = g;
const o = [g.base];
const P = [X(xi), Y(yi)];
const d1 = [1 / Math.hypot(1, m1), -m1 / Math.hypot(1, m1)], d2 = [-1 / Math.hypot(1, m2), m2 / Math.hypot(1, m2)];
ck(d1[0] * d2[0] + d1[1] * d2[1], 0);
o.push(g.clipped(lineXY(g, m1, c1, C.blue, 3.5) + lineXY(g, m2, c2, C.rust, 3.5)));
o.push(rightMark(P, [P[0] + d1[0] * 40, P[1] + d1[1] * 40], [P[0] + d2[0] * 40, P[1] + d2[1] * 40], 14, C.ink));
o.push(dot(X(4), Y(-3), C.mustard, 8));
o.push(g.labels);
o.push(halo(X(3.9), Y(1.55), '2x − 7y = 1', { size: 16, weight: 700, fill: C.blue }));
o.push(halo(X(2.45), Y(3.55), '7x + 2y − 22 = 0', { size: 16, weight: 700, fill: C.rust }));
o.push(halo(X(4.3), Y(-3) + 6, '(4, −3)', { size: 17, weight: 700 }));
o.push(steps(560, 125, 320, 'Perpendicular line', [
  ['Given line 2x − 7y = 1', { size: 16 }],
  ['Perpendicular: 7x + 2y = value', { size: 16 }],
  ['7(4) + 2(−3) = 22', { size: 16 }],
  ['7x + 2y − 22 = 0', { size: 17, weight: 700, fill: C.rust }],
  ['Gradients 2/7 and −7/2: product −1', { size: 16, fill: C.muted }],
], { size: 17 }).svg);
export const figures = [ibfig('01-perpendicular-line', '## Parallel and perpendicular lines: a shortcut',
  S(560, 'A line perpendicular to 2x − 7y = 1', o.join('\n')),
  'Two lines on equal axes meeting at a right angle: 2x − 7y = 1 with gradient 2/7, and the perpendicular 7x + 2y − 22 = 0 with gradient −7/2 through the point (4, −3).',
  'The line through (4, −3) perpendicular to 2x − 7y = 1 is 7x + 2y − 22 = 0; the gradients 2/7 and −7/2 multiply to −1.')];
