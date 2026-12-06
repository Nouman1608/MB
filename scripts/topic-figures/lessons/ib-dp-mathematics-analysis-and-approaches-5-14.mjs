// IB AA 5.14: related rates, balloon rising at 3 m/s, 100 m from the observer (notes' worked answer): d(theta)/dt = 0.015 rad/s at h = 100.
import { C, S, ibfig, t, line, dash, dot, halo, steps, ck, near, arrow, rightMark, arc, sp, circle } from './_ib-aa-helpers.mjs';
import { dfd } from './_ib-aa-c5b.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-5-14';
const D = 100, h = 100, dh = 3;
const theta = (hh) => Math.atan(hh / D);
near(theta(h), Math.PI / 4, 1e-12);
const sec2 = 1 / Math.cos(theta(h)) ** 2; near(sec2, 2, 1e-12);
const dth = dh / D / sec2; near(dth, 0.015, 1e-12);
near(dfd(theta, h) * dh, 0.015, 1e-9); // independent derivative of arctan(h/100) times 3
const k = 2.6; // px per metre, same both ways
const O = [110, 470], F = [O[0] + D * k, O[1]], B = [F[0], O[1] - h * k];
near(Math.atan2(O[1] - B[1], F[0] - O[0]), Math.PI / 4, 1e-12);
const o = [];
o.push(line(O[0] - 40, O[1], F[0] + 60, O[1], C.ink, 3));
o.push(line(O[0], O[1], B[0], B[1], C.blue, 3.5));
o.push(dash(F[0], F[1], B[0], B[1], C.ink, 2.5));
o.push(rightMark(F, [O[0], O[1]], [B[0], B[1]], 18, C.ink));
o.push(arc(O[0], O[1], 60, 0, 45, C.rust, 4));
o.push(halo(O[0] + 76, O[1] - 20, 'θ = π/4', { size: 19, weight: 700, fill: C.rust }));
o.push(circle(B[0], B[1], 16, C.cream, C.ink, 3));
o.push(arrow(B[0], B[1] - 22, B[0], B[1] - 80, { color: C.tealDark, w: 4, marker: 'ahT' }));
o.push(`<text x="${B[0] + 16}" y="${B[1] - 50}" font-size="18" font-weight="700" fill="${C.tealDark}">dh/dt = 3 ${sp('m s^(−1)')}</text>`);
o.push(dot(O[0], O[1], C.mustard, 8));
o.push(halo(O[0] - 4, O[1] + 34, 'observer', { size: 18, weight: 700, anchor: 'middle' }));
o.push(halo((O[0] + F[0]) / 2, O[1] + 34, '100 m', { size: 18, weight: 700, anchor: 'middle' }));
o.push(halo(B[0] + 14, (B[1] + F[1]) / 2 + 6, 'h = 100 m', { size: 18, weight: 700 }));
o.push(halo((O[0] + B[0]) / 2 - 18, (O[1] + B[1]) / 2 - 14, 'line of sight', { size: 16, fill: C.blue, anchor: 'end' }));
o.push(steps(560, 130, 320, 'dθ/dt when h = 100', [
  ['tan θ = h/100', { size: 17 }],
  ['sec²θ dθ/dt = (1/100) dh/dt', { size: 16 }],
  ['At h = 100: θ = π/4, sec²θ = 2', { size: 16 }],
  ['2 dθ/dt = 3/100', { size: 17 }],
  ['dθ/dt = 0.015 rad s⁻¹', { size: 19, weight: 700, fill: C.rust }],
  ['Differentiate, then substitute.', { size: 15, fill: C.muted }],
], { size: 18 }).svg);
export const figures = [ibfig('01-balloon-angle', '### Worked example 5 (calculator-free): an angle',
  S(550, 'Related rates: a rising balloon and the angle of elevation', o.join('\n')),
  'A right-angled triangle with the observer on the ground, the balloon directly above a point 100 m away and 100 m high, so the angle of elevation is π/4. The balloon rises at 3 m per second. From tan θ = h/100, differentiating gives sec²θ dθ/dt = (1/100) dh/dt, so dθ/dt = 0.015 radians per second.',
  'Balloon rising at 3 m s⁻¹, 100 m from the observer: at h = 100, θ = π/4, sec²θ = 2 and dθ/dt = 0.015 rad s⁻¹.')];
