// IB AA 2.3 graphs: the notes' GDC-to-paper example y = x^2 e^(-x), 0 <= x <= 5.
import { C, S, ibfig, t, dash, dot, halo, steps, ck, near, frame, curve, sp } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-2-3';
const f = (x) => x * x * Math.exp(-x), df = (x) => (2 * x - x * x) * Math.exp(-x);
ck(f(0), 0); ck(df(2), 0); near(f(2), 0.541, 5e-4); near(f(5), 0.168, 5e-4);
ck(Math.round(f(2) * 1000) / 1000, 0.541); ck(Math.round(f(5) * 1000) / 1000, 0.168);
let mx = 0, ax = 0; for (let x = 0; x <= 5 + 1e-9; x += 0.001) if (f(x) > mx) { mx = f(x); ax = x; }
near(ax, 2, 1e-3);
for (let x = 0.01; x <= 5; x += 0.01) if (!(f(x) > 0)) throw new Error('touches axis');
const g = frame({ ox: 150, oy: 360, sx: 55, sy: 300, xmin: -1, xmax: 6.5, ymin: -0.2, ymax: 0.8, lx: 1, ly: 0.2, gy: 0.1 });
const { X, Y } = g;
const o = [g.base];
o.push(dash(X(2), Y(0.541), X(2), Y(0), C.muted, 2), dash(X(2), Y(0.541), X(0), Y(0.541), C.muted, 2));
o.push(curve(f, 0, 5, X, Y, C.tealDark, { w: 4.5 }));
o.push(dot(X(0), Y(0), C.mustard, 8), dot(X(2), Y(f(2)), C.mustard, 8), dot(X(5), Y(f(5)), C.mustard, 8));
o.push(g.labels);
o.push(halo(X(2) + 16, Y(0.541) - 12, '(2, 0.541)', { size: 17, weight: 700 }));
o.push(halo(X(0) - 12, Y(0) - 12, '(0, 0)', { size: 17, weight: 700, anchor: 'end' }));
o.push(halo(X(5), Y(f(5)) + 34, '(5, 0.168)', { size: 17, weight: 700, anchor: 'middle' }));
o.push(steps(560, 125, 320, 'y = x²e' + sp('^(−x)') + ', 0 ≤ x ≤ 5', [
  ['Start (0, 0)', { size: 16 }],
  ['Maximum (2, 0.541)', { size: 16 }],
  ['End (5, 0.168)', { size: 16 }],
  ['The curve never returns to the', { size: 16 }],
  ['axis inside the domain', { size: 16 }],
], { size: 17 }).svg);
export const figures = [ibfig('01-gdc-to-paper', '## Worked example 3: transferring a graph from a GDC',
  S(480, 'From the GDC screen to paper: y = x²e' + sp('^(−x)'), o.join('\n')),
  'Graph of y = x² e to the power minus x for x from 0 to 5, starting at (0, 0), rising to a maximum at (2, 0.541) and falling to the end point (5, 0.168). It stays above the x-axis after the origin.',
  'y = x²e^(−x) for 0 ≤ x ≤ 5: start (0, 0), maximum (2, 0.541), end (5, 0.168); the curve does not return to the axis.')];
