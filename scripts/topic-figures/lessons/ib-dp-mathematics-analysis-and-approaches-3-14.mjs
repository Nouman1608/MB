// IB AA 3.14 lines: the notes' kinematics reminder r = (1, 2) + t(6, 8): speed 10, position at t = 0.5 is (4, 6).
import { C, S, ibfig, t, dot, halo, steps, ck, near, frame, lineXY, arrow } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-3-14';
const a = [1, 2], b = [6, 8];
const speed = Math.hypot(...b); ck(speed, 10);
const pos = (tt) => [a[0] + tt * b[0], a[1] + tt * b[1]];
ck(pos(0.5)[0], 4); ck(pos(0.5)[1], 6);
const m = b[1] / b[0], c = a[1] - m * a[0];
for (const tt of [0, 0.5, 1]) { const p = pos(tt); near(p[1], m * p[0] + c, 1e-12); }
const g = frame({ ox: 106, oy: 521, sx: 36, sy: 36, xmin: -1, xmax: 9, ymin: -1, ymax: 11, lx: 1, ly: 1, size: 14 });
const { X, Y } = g, o = [g.base];
o.push(g.clipped(lineXY(g, m, c, C.tealDark, 3)));
const e = pos(1);
o.push(arrow(X(a[0]), Y(a[1]), X(e[0]) - 3, Y(e[1]) + 4, { color: C.rust, w: 4.5, marker: 'ahR' }));
o.push(dot(X(0.0 + a[0]), Y(a[1]), C.mustard, 8), dot(X(pos(0.5)[0]), Y(pos(0.5)[1]), C.mustard, 8));
o.push(g.labels);
o.push(halo(X(1) + 14, Y(2) + 22, 't = 0: (1, 2)', { size: 16, weight: 700 }));
o.push(halo(X(4) + 14, Y(6) + 6, 't = 0.5: (4, 6)', { size: 16, weight: 700 }));
o.push(halo(X(4.9), Y(9.0), 'b = (6, 8), |b| = 10', { size: 16, weight: 700, fill: C.rust, anchor: 'end' }));
o.push(steps(500, 130, 380, 'r = (1, 2) + t(6, 8)', [
  ['Initial position (1, 2)', { size: 17 }],
  ['Velocity b = (6, 8)', { size: 17 }],
  ['Speed |b| = √(36 + 64) = 10', { size: 17, weight: 700, fill: C.rust }],
  ['At t = 0.5: (1 + 3, 2 + 4) = (4, 6)', { size: 17 }],
  ['Gradient of the line 8/6 = 4/3', { size: 17, fill: C.muted }],
], { size: 18 }).svg);
export const figures = [ibfig('01-kinematics-line', '## Lines as paths: kinematics',
  S(600, 'A line as a path: r = (1, 2) + t(6, 8)', o.join('\n')),
  'Graph on equal axes of the line r = (1, 2) + t(6, 8). The point (1, 2) at t = 0 and the point (4, 6) at t = 0.5 are marked, and an arrow along the line shows the velocity vector (6, 8), whose length is the speed 10.',
  'The path r = (1, 2) + t(6, 8): speed 10 units per unit time, and at t = 0.5 the position is (4, 6).')];
