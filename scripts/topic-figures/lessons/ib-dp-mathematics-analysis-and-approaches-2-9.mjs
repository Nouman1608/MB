// IB AA 2.9: e^x and ln x are reflections in y = x and never meet (notes' "Comparing graphs").
import { C, S, ibfig, t, line, dash, dot, halo, steps, ck, near, ok, curve, frame, key } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-2-9';
const f = Math.exp, g = Math.log;
// inverse pair: g(f(x)) = x, f(g(x)) = x; reflect points in y = x
for (const x of [-2, -0.5, 0, 1, 2.3]) near(g(f(x)), x, 1e-12);
for (const x of [0.2, 1, 3]) near(f(g(x)), x, 1e-12);
ck(f(0), 1); ck(g(1), 0);
// they never meet: e^x - ln x has a positive minimum on x > 0 (scan)
let minGap = 1e9; for (let x = 0.001; x < 6; x += 0.001) minGap = Math.min(minGap, f(x) - g(x));
ok(minGap > 2, 'gap');
const gp = frame({ ox: 290, oy: 360, sx: 60, sy: 60, xmin: -3.5, xmax: 3.5, ymin: -3, ymax: 4, lx: 1, ly: 1 });
const { X, Y } = gp;
const o = [gp.base];
o.push(gp.clipped(
  line(X(-3.5), Y(-3.5), X(4), Y(4), C.muted, 2.5).replace('/>', ' stroke-dasharray="8 6"/>') +
  line(X(-3.5), Y(0), X(3.5), Y(0), C.tealDark, 2).replace('/>', ' stroke-dasharray="3 5"/>') +
  line(X(0), Y(-3), X(0), Y(4), C.rust, 2).replace('/>', ' stroke-dasharray="3 5"/>') +
  curve(f, -3.5, 3.5, X, Y, C.tealDark, { w: 4.5 }) + curve(g, 0.04, 3.5, X, Y, C.rust, { w: 4.5 })));
o.push(dot(X(0), Y(1), C.mustard, 8), dot(X(1), Y(0), C.mustard, 8));
o.push(gp.labels);
o.push(halo(X(0) + 14, Y(1) - 4, '(0, 1)', { size: 16, weight: 700 }));
o.push(halo(X(1) + 12, Y(0) + 24, '(1, 0)', { size: 16, weight: 700 }));
o.push(halo(X(-3.4), Y(0.12) - 10, 'y = 0', { size: 15, fill: C.tealDark }));
o.push(halo(X(0) - 8, Y(-2.6), 'x = 0', { size: 15, fill: C.rust, anchor: 'end' }));
o.push(halo(X(1.4), Y(3.3), 'y = eˣ', { size: 18, weight: 700, fill: C.tealDark }));
o.push(halo(X(1.9), Y(1.3), 'y = ln x', { size: 18, weight: 700, fill: C.rust }));
o.push(halo(X(-3.3), Y(-2.2), 'y = x', { size: 16, fill: C.muted }));
o.push(steps(525, 130, 360, 'Inverse functions', [
  ['eˣ and ln x are reflections', { size: 16 }],
  ['of each other in y = x.', { size: 16 }],
  ['They never meet.', { size: 16 }],
  ['eˣ: through (0, 1), asymptote y = 0', { size: 16 }],
  ['ln x: through (1, 0), asymptote x = 0', { size: 16 }],
], { size: 17 }).svg);
export const figures = [ibfig('01-exp-log-reflection', '## Inverses: undoing each other',
  S(585, 'y = eˣ and y = ln x: reflections in y = x', o.join('\n')),
  'Graphs of y = e^x and y = ln x on equal axes with the dashed line y = x. The two curves are mirror images in that line and never meet. e^x passes through (0, 1) with asymptote y = 0; ln x passes through (1, 0) with asymptote x = 0.',
  'eˣ and ln x are reflections of each other in y = x, so they never meet.')];
