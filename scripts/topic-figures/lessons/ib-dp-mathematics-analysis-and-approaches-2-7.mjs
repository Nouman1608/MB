// IB AA 2.7 quadratic inequalities: the notes' example 5 - 4x - x^2 > 0.
import { C, S, ibfig, t, line, dot, halo, steps, ck, frame, curve, area, key } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-2-7';
const f = (x) => 5 - 4 * x - x * x;
ck(f(-5), 0); ck(f(1), 0); ck((x => x * x + 4 * x - 5)(-5), 0); ck((x => (x + 5) * (x - 1))(3), 3 * 3 + 4 * 3 - 5);
for (const x of [-4, -2, 0, 0.5]) if (!(f(x) > 0)) throw new Error('should be positive');
for (const x of [-6, 2, 3]) if (!(f(x) < 0)) throw new Error('should be negative');
const g = frame({ ox: 340, oy: 365, sx: 40, sy: 20, xmin: -7, xmax: 4, ymin: -8, ymax: 12, lx: 1, ly: 4, gy: 2 });
const { X, Y } = g;
const o = [g.base];
o.push(g.clipped(area(f, -5, 1, g, C.cream, { base: 0 })));
o.push(g.clipped(curve(f, -7, 4, X, Y, C.tealDark, { w: 4.5 })));
o.push(line(X(-5), Y(0), X(1), Y(0), C.rust, 7));
o.push(`<circle cx="${X(-5)}" cy="${Y(0)}" r="8" fill="#ffffff" stroke="${C.ink}" stroke-width="3"/><circle cx="${X(1)}" cy="${Y(0)}" r="8" fill="#ffffff" stroke="${C.ink}" stroke-width="3"/>`);
o.push(g.labels);
o.push(halo(X(-5) - 12, Y(0) - 14, '−5', { size: 17, weight: 700, anchor: 'end' }));
o.push(halo(X(1) + 12, Y(0) - 14, '1', { size: 17, weight: 700 }));
o.push(halo(X(3.6), Y(9.5), 'y = 5 − 4x − x²', { size: 16, weight: 700, fill: C.tealDark, anchor: 'end' }));
o.push(key(570, 340, [[C.cream, 'where 5 − 4x − x² &gt; 0']], { size: 15 }));
o.push(steps(570, 125, 310, '5 − 4x − x² &gt; 0', [
  ['x² + 4x − 5 &lt; 0', { size: 16 }],
  ['(x + 5)(x − 1) &lt; 0', { size: 16 }],
  ['−5 &lt; x &lt; 1', { size: 18, weight: 700, fill: C.rust }],
], { size: 17 }).svg);
export const figures = [ibfig('01-quadratic-inequality', '## Quadratic inequalities',
  S(560, 'Solving a quadratic inequality from the graph', o.join('\n')),
  'Graph of y = 5 − 4x − x² with the region above the x-axis shaded between x = −5 and x = 1. Open circles at −5 and 1 on the x-axis show the solution −5 < x < 1 of 5 − 4x − x² > 0.',
  '5 − 4x − x² > 0 becomes x² + 4x − 5 < 0, so (x + 5)(x − 1) < 0 and −5 < x < 1.')];
