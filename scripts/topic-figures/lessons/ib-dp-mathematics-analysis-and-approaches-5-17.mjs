// IB AA 5.17: the notes' "two set-ups compared": y = x^2 about the y-axis (up to y = 4) and about the x-axis (0 <= x <= 2).
import { C, S, ibfig, t, line, dash, dot, halo, steps, ck, near, curve, frame, area, key, rect } from './_ib-aa-helpers.mjs';
import { simpson } from './_ib-aa-c5b.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-5-17';
const PI = Math.PI;
near(PI * simpson((y) => y, 0, 4), 8 * PI, 1e-9);          // about y-axis: radius x, x^2 = y
near(simpson((x) => 4 - x * x, 0, 2), 16 / 3, 1e-9); near(simpson((y) => Math.sqrt(y), 0, 4), 16 / 3, 1e-4);  // strips x = sqrt(y), checked by vertical strips too
near(PI * simpson((x) => (x * x) ** 2, 0, 2), 32 * PI / 5, 1e-9); // about x-axis: radius y = x^2
const sc = 68;
const L = frame({ ox: 90, oy: 425, sx: sc, sy: sc, xmin: 0, xmax: 3.2, ymin: 0, ymax: 4.5, lx: 1, ly: 1 });
const R = frame({ ox: 540, oy: 425, sx: sc, sy: sc, xmin: 0, xmax: 3.2, ymin: 0, ymax: 4.5, lx: 1, ly: 1 });
const f = (x) => x * x;
const o = [L.base, R.base];
// left region: x >= 0, x^2 <= y <= 4 (closed path: curve from (0,0) to (2,4), across to (0,4), back down the y-axis)
let d = `M${L.X(0)},${L.Y(0)}`;
for (let x = 0; x <= 2 + 1e-9; x += 0.02) d += `L${L.X(x).toFixed(1)},${L.Y(f(x)).toFixed(1)}`;
d += `L${L.X(0)},${L.Y(4)}Z`;
o.push(`<path d="${d}" fill="${C.cream}" stroke="none"/>`);
o.push(area(f, 0, 2, R, C.tealLight));
o.push(L.clipped(curve(f, 0, 2.2, L.X, L.Y, C.tealDark, { w: 4.5 })), R.clipped(curve(f, 0, 2.2, R.X, R.Y, C.tealDark, { w: 4.5 })));
o.push(line(L.X(0), L.Y(4), L.X(2), L.Y(4), C.blue, 3.5));
o.push(line(R.X(2), R.Y(0), R.X(2), R.Y(4), C.blue, 3, ));
// thin discs (strips): left horizontal at y0, right vertical at x0
const y0 = 2.5, x0 = 1.3;
o.push(rect(L.X(0), L.Y(y0) - 5, (Math.sqrt(y0)) * sc, 10, C.rust, C.ink, 1.5));
o.push(rect(R.X(x0) - 5, R.Y(x0 * x0), 10, x0 * x0 * sc, C.rust, C.ink, 1.5));
// axes of rotation
o.push(line(L.X(0), L.Y(0), L.X(0), L.Y(4.5), C.rust, 6), line(R.X(0), R.Y(0), R.X(3.2), R.Y(0), C.rust, 6));
o.push(L.labels, R.labels);
o.push(halo(L.X(2.45), L.Y(4) - 10, 'y = 4', { size: 16, weight: 700, fill: C.blue, anchor: 'middle' }));
o.push(halo(L.X(1.3), L.Y(0.95), 'y = x²', { size: 16, weight: 700, fill: C.tealDark }));
o.push(halo(R.X(2.0) + 12, R.Y(3.4), 'x = 2', { size: 16, weight: 700, fill: C.blue }));
o.push(halo(R.X(1.55), R.Y(3.2), 'y = x²', { size: 16, weight: 700, fill: C.tealDark, anchor: 'end' }));
o.push(halo(L.X(1.78), L.Y(y0) - 8, 'disc:', { size: 15, weight: 700 }), halo(L.X(1.78), L.Y(y0) + 12, 'radius x', { size: 15, weight: 700 }));
o.push(halo(R.X(1.15), R.Y(2.5), 'disc:', { size: 15, weight: 700, anchor: 'end' }), halo(R.X(1.15), R.Y(2.5) + 20, 'radius y', { size: 15, weight: 700, anchor: 'end' }));
o.push(t(L.box.x0 + 8, 104, 'About the y-axis', { size: 18, weight: 700, fill: C.tealDark }));
o.push(t(R.box.x0 + 8, 104, 'About the x-axis', { size: 18, weight: 700, fill: C.tealDark }));
o.push(key(40, 476, [[C.rust, 'axis of rotation (thick line) and a thin disc']], { size: 15 }));
o.push(steps(30, 500, 425, 'Region left of y = x², up to y = 4', [
  ['V = π ∫₀⁴ x² dy = π ∫₀⁴ y dy = 8π', { size: 17, weight: 700, fill: C.rust }],
  ['Area (strips x = √y): ∫₀⁴ √y dy = 16/3', { size: 16 }],
], { size: 17 }).svg);
o.push(steps(465, 500, 405, 'Region under y = x², 0 ≤ x ≤ 2', [
  ['V = π ∫₀² x⁴ dx = 32π/5', { size: 17, weight: 700, fill: C.rust }],
  ['Limits are x-values (dx for the x-axis)', { size: 16 }],
], { size: 17 }).svg);
export const figures = [ibfig('01-two-setups', '## Volumes of revolution: where the formula comes from',
  S(620, 'Two set-ups compared: rotating y = x² about each axis', o.join('\n')),
  'Two graphs of y = x². On the left, the region between the curve, the y-axis and y = 4 is rotated about the y-axis, giving volume π times the integral of y from 0 to 4, which is 8π, with the same region having area 16/3. On the right, the region under the curve for 0 ≤ x ≤ 2 is rotated about the x-axis, giving π times the integral of x⁴ from 0 to 2, which is 32π/5.',
  'Same curve, two rotations: about the y-axis the volume is π∫₀⁴ y dy = 8π (area 16/3); about the x-axis it is π∫₀² x⁴ dx = 32π/5.')];
