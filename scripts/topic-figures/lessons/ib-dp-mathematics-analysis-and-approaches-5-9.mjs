// IB AA 5.9: the kinematics chain (s, v, a) and the displacement / distance / speed definitions, from the notes' Core recall.
import { C, S, ibfig, t, panel, arrow, fits } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-5-9';
// numeric check of the chain with s = t^3 - 3t^2 on [0, 4]: v = 3t^2 - 6t, a = 6t - 6, distance vs displacement (only used to validate the stated relations)
const s = (t0) => t0 ** 3 - 3 * t0 ** 2, v = (t0) => 3 * t0 ** 2 - 6 * t0, a = (t0) => 6 * t0 - 6;
const nd = (f, x) => (f(x + 1e-6) - f(x - 1e-6)) / 2e-6;
for (const x of [0.5, 1.5, 3]) { if (Math.abs(nd(s, x) - v(x)) > 1e-4 || Math.abs(nd(v, x) - a(x)) > 1e-4) throw new Error('chain'); }
let o = '';
const bx = [30, 350, 670], bw = 190, by = 130, bh = 118;
const boxes = [['Displacement s', ['signed position', 'from a fixed point O']], ['Velocity v', ['v = ds/dt', 'sign shows direction']], ['Acceleration a', ['a = dv/dt = d²s/dt²', 'sign shows direction of', 'the change in velocity']]];
boxes.forEach(([h, ls], i) => {
  o += panel(bx[i], by, bw, bh, '#ffffff', C.panelEdge);
  o += t(bx[i] + bw / 2, by + 30, h, { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark });
  ls.forEach((l, k) => { o += t(bx[i] + bw / 2, by + 58 + k * 23, fits(l, 15, bw - 10), { size: 15, anchor: 'middle' }); });
});
for (let i = 0; i < 2; i++) {
  const x1 = bx[i] + bw + 8, x2 = bx[i + 1] - 8, xm = (x1 + x2) / 2;
  o += arrow(x1, by + 30, x2, by + 30, { color: C.rust, marker: 'ahR' });
  o += t(xm, by + 22, 'differentiate', { size: 13, anchor: 'middle', fill: C.rust, weight: 700 });
  o += arrow(x2, by + 84, x1, by + 84, { color: C.tealDark, marker: 'ahT' });
  o += t(xm, by + 106, i === 0 ? 'integrate, + k' : 'integrate, + c', { size: 13, anchor: 'middle', fill: C.tealDark, weight: 700 });
}
o += t(450, by + 150, 'Each integration up the chain needs its own boundary condition.', { size: 16, anchor: 'middle', fill: C.muted });
const py = 330, pw = 270, gap = 15, x00 = 30;
const info = [
  ['Displacement', ['t₁ to t₂: ∫ v dt', 'can be negative'], C.tealDark],
  ['Distance', ['t₁ to t₂: ∫ |v| dt', 'cannot be negative'], C.rust],
  ['Speed', ['speed = |v|', 'cannot be negative'], C.blue],
];
info.forEach(([h, ls, col], i) => {
  const x = x00 + i * (pw + gap);
  o += panel(x, py, pw, 112, '#ffffff', C.panelEdge);
  o += t(x + 18, py + 32, h, { size: 19, weight: 700, fill: col });
  o += t(x + 18, py + 66, ls[0], { size: 18, weight: 700 });
  o += t(x + 18, py + 94, ls[1], { size: 16, fill: C.muted });
});
o += panel(x00, py + 128, 3 * pw + 2 * gap, 118, '#ffffff', C.panelEdge);
const rows = [['Changes direction:', 'v = 0 and v changes sign'], ['Speeding up:', 'v and a have the same sign'], ['Slowing down:', 'v and a have opposite signs']];
rows.forEach(([a1, b1], i) => { o += t(x00 + 20, py + 164 + i * 32, a1, { size: 18, weight: 700, fill: C.tealDark }) + t(x00 + 220, py + 164 + i * 32, b1, { size: 18 }); });
export const figures = [ibfig('01-kinematics-chain', '## The vocabulary, precisely',
  S(600, 'Displacement, velocity and acceleration', o),
  'A diagram linking displacement s, velocity v and acceleration a. Differentiating moves from s to v to a; integrating, with a constant each time, moves back. Below, displacement is the integral of v, distance is the integral of the size of v, speed is the size of v, and a particle speeds up when v and a have the same sign.',
  'Differentiate s to get v and a; integrate with a boundary condition to go back. Displacement is ∫ v dt, distance is ∫ |v| dt, and speed is |v|.')];
