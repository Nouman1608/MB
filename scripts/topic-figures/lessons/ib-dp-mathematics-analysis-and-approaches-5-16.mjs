// IB AA 5.16: u = e^x turns the integral of e^x/(e^(2x) + 1) over [0, ln sqrt3] into 1/(u^2 + 1) over [1, sqrt3]; same area pi/12.
import { C, S, ibfig, t, line, dash, dot, halo, steps, ck, near, curve, frame, area, arrow } from './_ib-aa-helpers.mjs';
import { simpson } from './_ib-aa-c5b.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-5-16';
const fx = (x) => Math.exp(x) / (Math.exp(2 * x) + 1), fu = (u) => 1 / (u * u + 1);
const b = Math.log(Math.sqrt(3));
near(Math.exp(0), 1, 1e-12); near(Math.exp(b), Math.sqrt(3), 1e-12);
const Ax = simpson(fx, 0, b), Au = simpson(fu, 1, Math.sqrt(3));
near(Ax, Math.PI / 12, 1e-9); near(Au, Math.PI / 12, 1e-9); near(Math.atan(Math.sqrt(3)) - Math.atan(1), Math.PI / 12, 1e-12);
near(Math.PI / 3 - Math.PI / 4, Math.PI / 12, 1e-12);
const L = frame({ ox: 70, oy: 362, sx: 300, sy: 220, xmin: 0, xmax: 1, ymin: 0, ymax: 1.1, lx: 0.5, ly: 0.5, gy: 0.25, gx: 0.25, skipX: [0.5], xl: 'x' });
const R = frame({ ox: 540, oy: 362, sx: 160, sy: 220, xmin: 0, xmax: 2, ymin: 0, ymax: 1.1, lx: 1, ly: 0.5, gy: 0.25, gx: 0.5, xl: 'u', skipX: [] });
const o = [L.base, R.base];
o.push(area(fx, 0, b, L, C.cream, { edge: C.olive }), area(fu, 1, Math.sqrt(3), R, C.cream, { edge: C.olive }));
o.push(L.clipped(curve(fx, 0, 1, L.X, L.Y, C.tealDark, { w: 4.5 })), R.clipped(curve(fu, 0, 2, R.X, R.Y, C.blue, { w: 4.5 })));
o.push(L.labels, R.labels);
o.push(t(L.X(b), L.Y(0) + 22, 'ln √3', { size: 15, anchor: 'middle', weight: 700 }));
o.push(t(R.X(Math.sqrt(3)), R.Y(0) + 22, '√3', { size: 15, anchor: 'middle', weight: 700 }));
o.push(dash(L.X(b), L.Y(0), L.X(b), L.Y(fx(b)), C.olive, 2), dash(R.X(Math.sqrt(3)), R.Y(0), R.X(Math.sqrt(3)), R.Y(fu(Math.sqrt(3))), C.olive, 2));
o.push(t(L.X(b / 2), L.Y(0.17), 'π/12', { size: 18, weight: 700, anchor: 'middle', fill: C.olive }));
o.push(t(R.X(1.37), R.Y(0.14), 'π/12', { size: 18, weight: 700, anchor: 'middle', fill: C.olive }));
o.push(t(L.box.x0 + 8, 108, 'x-world: y = eˣ/(e²ˣ + 1)', { size: 16, weight: 700, fill: C.tealDark }));
o.push(t(R.box.x0 + 8, 108, 'u-world: y = 1/(u² + 1)', { size: 16, weight: 700, fill: C.blue }));
o.push(arrow(395, 240, 470, 240, { color: C.tealDark, w: 3.5, marker: 'ahT' }));
o.push(t(432, 222, 'u = eˣ', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(steps(40, 410, 820, 'Limits change with the variable', [
  ['x = 0 → u = 1,  x = ln √3 → u = √3,  and eˣ dx = du', { size: 17 }],
  ['∫ 1/(u² + 1) du from u = 1 to √3 = [arctan u] = π/3 − π/4 = π/12', { size: 17, weight: 700, fill: C.rust }],
], { size: 18 }).svg);
export const figures = [ibfig('01-substitution-limits', '### Worked example 3 (calculator-free): an exponential substitution',
  S(530, 'Substitution u = eˣ: new limits, same area π/12', o.join('\n')),
  'Two graphs with the same shaded area. On the left, y = eˣ/(e²ˣ + 1) from x = 0 to x = ln √3. On the right, after the substitution u = eˣ, y = 1/(u² + 1) from u = 1 to u = √3. Both areas equal π/12, which is π/3 minus π/4.',
  'With u = eˣ the limits 0 and ln √3 become 1 and √3, and ∫ 1/(u² + 1) du = π/3 − π/4 = π/12 gives the same area as the original integral.')];
