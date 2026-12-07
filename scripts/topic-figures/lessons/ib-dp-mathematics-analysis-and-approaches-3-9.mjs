// IB AA 3.9: inverse circular functions, the notes' table of domains and ranges.
import { C, S, ibfig, t, line, dash, dot, halo, steps, ck, near, curve, frame, key } from './_ib-aa-helpers.mjs';
import { ylabs, piStr } from './_ib-aa-trig.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-3-9';
const P = Math.PI;
// printed table values, recomputed
near(Math.asin(-1), -P / 2, 1e-12); near(Math.asin(1), P / 2, 1e-12); near(Math.asin(0), 0, 1e-12);
near(Math.acos(-1), P, 1e-12); near(Math.acos(1), 0, 1e-12); near(Math.acos(0), P / 2, 1e-12);
near(Math.atan(1e9), P / 2, 1e-8); near(Math.atan(0), 0, 1e-12);
const u = 62;
const L = frame({ ox: 150, oy: 380, sx: u, sy: u, xmin: -1.5, xmax: 1.5, ymin: -2, ymax: 3.5, lx: 1, ly: 100, gx: 0.5, gy: 0.5, skipY: [0], size: 15 });
const R = frame({ ox: 620, oy: 380, sx: u, sy: u, xmin: -4, xmax: 4, ymin: -2, ymax: 2, lx: 1, ly: 100, gx: 1, gy: 0.5, skipY: [0], size: 15 });
const o = [L.base, R.base];
o.push(L.clipped(curve(Math.asin, -1, 1, L.X, L.Y, C.blue, { w: 4.5, step: 0.005 }) + curve(Math.acos, -1, 1, L.X, L.Y, C.rust, { w: 4.5, step: 0.005 })));
o.push(R.clipped(dash(R.X(-4), R.Y(P / 2), R.X(4), R.Y(P / 2), C.muted, 2.5) + dash(R.X(-4), R.Y(-P / 2), R.X(4), R.Y(-P / 2), C.muted, 2.5) + curve(Math.atan, -4, 4, R.X, R.Y, C.tealDark, { w: 4.5, step: 0.02 })));
for (const [x, y, c] of [[-1, -P / 2, C.blue], [1, P / 2, C.blue], [-1, P, C.rust], [1, 0, C.rust], [0, P / 2, C.rust], [0, 0, C.blue]]) o.push(dot(L.X(x), L.Y(y), C.mustard, 6));
o.push(L.labels, R.labels);
o.push(ylabs(L, [[-P / 2, piStr(-1, 2)], [P / 2, piStr(1, 2)], [P, piStr(1)]]));
o.push(ylabs(R, [[-P / 2, piStr(-1, 2)], [P / 2, piStr(1, 2)]]));
o.push(halo(R.X(3.9), R.Y(P / 2) - 8, 'y = π/2', { size: 15, anchor: 'end', fill: C.muted, weight: 700 }), halo(R.X(3.9), R.Y(-P / 2) + 20, 'y = −π/2', { size: 15, anchor: 'end', fill: C.muted, weight: 700 }));
o.push(key(L.box.x0 - 40, 575, [[C.blue, 'arcsin x'], [C.rust, 'arccos x']], { size: 16 }));
o.push(key(R.box.x0 + 150, 575, [[C.tealDark, 'arctan x']], { size: 16 }));
o.push(steps(60, 605, 800, 'Domains and ranges (equal scales on both axes)', [
  ['arcsin x: −1 ≤ x ≤ 1, range −π/2 ≤ y ≤ π/2.   arccos x: −1 ≤ x ≤ 1, range 0 ≤ y ≤ π.', { size: 17 }],
  ['arctan x: x ∈ ℝ, range −π/2 &lt; y &lt; π/2, with asymptotes y = ±π/2.', { size: 17 }],
], { size: 17 }).svg);
export const figures = [ibfig('01-inverse-graphs', '## Inverse circular functions',
  S(765, 'Graphs of arcsin, arccos and arctan', o.join('\n')),
  'Three graphs on equal scales. The arcsin graph rises from minus 1, minus pi over 2 to 1, pi over 2. The arccos graph falls from minus 1, pi to 1, 0 through 0, pi over 2. The arctan graph rises between the horizontal asymptotes y equals minus pi over 2 and y equals pi over 2.',
  'arcsin x, arccos x and arctan x: domains −1 ≤ x ≤ 1 for arcsin and arccos, all real x for arctan, and their ranges.')];
