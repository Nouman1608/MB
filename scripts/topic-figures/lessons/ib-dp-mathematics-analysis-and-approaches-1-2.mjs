// IB AA 1.2: the notes' worked reminder, u1 = 5, d = 3, least n with S_n > 500.
import { C, S, ibfig, t, line, dash, dot, halo, steps, ck, near, frame, ok, sb, xTitle } from './_ib-aa-s18.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-1-2';
const u1 = 5, d = 3;
const Sn = (n) => (n / 2) * (2 * u1 + (n - 1) * d);
for (let n = 1; n <= 20; n++) ck(Sn(n), (n * (3 * n + 7)) / 2, 'closed form');
ck(Sn(17), 493); ck(Sn(18), 549); ok(Sn(17) <= 500 && Sn(18) > 500);
const root = (-7 + Math.sqrt(49 + 4 * 3 * 1000)) / 6; near(root, 17.13, 0.005);
const g = frame({ ox: 90, oy: 475, sx: 24, sy: 0.5, xmin: 0, xmax: 20, ymin: 0, ymax: 700, lx: 2, ly: 100, xl: '', yl: `S${sb('n')}` });
const { X, Y } = g;
const o = [g.base];
o.push(g.clipped(`<line x1="${X(0)}" y1="${Y(500)}" x2="${X(20)}" y2="${Y(500)}" stroke="${C.rust}" stroke-width="3" stroke-dasharray="8 6"/>`));
for (let n = 1; n <= 20; n++) o.push(dot(X(n), Y(Sn(n)), n === 17 || n === 18 ? C.mustard : C.teal, n === 17 || n === 18 ? 8 : 6));
o.push(g.labels, xTitle(g, 'n'));
o.push(halo(X(0.4), Y(500) - 10, `S${sb('n')} = 500`, { size: 16, weight: 700, fill: C.rust }));
o.push(halo(X(16.6), Y(500) - 14, `S${sb('17')} = 493`, { size: 17, weight: 700, anchor: 'end' }));
o.push(halo(X(17.7), Y(549) - 22, `S${sb('18')} = 549`, { size: 17, weight: 700, anchor: 'end' }));
o.push(steps(620, 130, 260, 'Worked reminder', [
  [`u${sb('1')} = 5, d = 3`, { size: 18 }], [`S${sb('n')} = n(3n + 7)/2 > 500`, { size: 18 }], ['3n² + 7n − 1000 > 0', { size: 17 }],
  ['n > 17.13', { size: 17 }], ['n = 18', { size: 18, weight: 700, fill: C.rust }],
], { size: 18 }).svg);
export const figures = [ibfig('01-least-n', '## Question type 4: least n with technology',
  S(540, `Least n so that S${sb('n')} exceeds 500`, o.join('\n')),
  'Points showing the sum of the first n terms for u₁ = 5 and d = 3, with a dashed line at 500. S₁₇ = 493 is below the line and S₁₈ = 549 is above it, so the least n is 18.',
  'u₁ = 5, d = 3: S₁₇ = 493 lies below 500 and S₁₈ = 549 lies above it, so the least n with Sₙ > 500 is 18.')];
