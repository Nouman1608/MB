// IB AA 2.2 functions: the notes' range example f(x) = 1 - x^2 on -2 <= x <= 1.
import { C, S, ibfig, t, line, dash, dot, halo, steps, ck, frame, curve, key, rect } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-2-2';
const f = (x) => 1 - x * x;
ck(f(-2), -3); ck(f(1), 0); ck(f(0), 1);
let mx = -Infinity, mn = Infinity;
for (let x = -2; x <= 1 + 1e-9; x += 0.001) { mx = Math.max(mx, f(x)); mn = Math.min(mn, f(x)); }
ck(Math.round(mx * 1e6) / 1e6, 1); ck(Math.round(mn * 1e6) / 1e6, -3);
const g = frame({ ox: 250, oy: 245, sx: 60, sy: 60, xmin: -3, xmax: 2, ymin: -4, ymax: 2, lx: 1, ly: 1 });
const { X, Y } = g;
const o = [g.base];
o.push(dash(X(-2), Y(-3), X(0), Y(-3), C.rust, 2.5));
o.push(line(X(-2), Y(0), X(1), Y(0), C.blue, 7), line(X(0), Y(-3), X(0), Y(1), C.rust, 7));
o.push(curve(f, -2, 1, X, Y, C.tealDark, { w: 4.5 }));
o.push(dot(X(-2), Y(-3), C.mustard, 8), dot(X(1), Y(0), C.mustard, 8), dot(X(0), Y(1), C.mustard, 8));
o.push(g.labels);
o.push(halo(X(-2) + 14, Y(-3) + 28, '(−2, −3)', { size: 17, weight: 700 }));
o.push(halo(X(1) + 14, Y(0) - 12, '(1, 0)', { size: 17, weight: 700 }));
o.push(halo(X(0) + 16, Y(1) - 6, '(0, 1)', { size: 17, weight: 700 }));
o.push(key(560, 340, [[C.blue, 'domain −2 ≤ x ≤ 1']], { size: 16 }));
o.push(key(560, 372, [[C.rust, 'range −3 ≤ f(x) ≤ 1']], { size: 16 }));
o.push(steps(560, 125, 320, 'f(x) = 1 − x², −2 ≤ x ≤ 1', [
  ['f(−2) = −3, f(1) = 0', { size: 16 }],
  ['Vertex (0, 1) is in the domain', { size: 16 }],
  ['Range: −3 ≤ f(x) ≤ 1', { size: 17, weight: 700, fill: C.rust }],
], { size: 17 }).svg);
export const figures = [ibfig('01-domain-range', '## Worked example 2: a restricted domain',
  S(520, 'Range of a function on a restricted domain', o.join('\n')),
  'Graph of f(x) = 1 − x² from x = −2 to x = 1 with closed end points (−2, −3) and (1, 0) and the vertex (0, 1). The domain is marked on the x-axis and the range from −3 to 1 on the y-axis.',
  'f(x) = 1 − x² on −2 ≤ x ≤ 1: the end values are −3 and 0 and the vertex (0, 1) is inside the domain, so −3 ≤ f(x) ≤ 1.')];
