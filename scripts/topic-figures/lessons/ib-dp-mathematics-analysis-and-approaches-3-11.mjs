// IB AA 3.11 symmetry: the notes' example sin x = 0.8 on [0, 4pi].
import { C, S, ibfig, t, line, dash, dot, halo, ck, near, curve, frame, key } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-3-11';
const k = 0.8, al = Math.asin(k), P = Math.PI;
const sols = [al, P - al, al + 2 * P, P - al + 2 * P];
near(al, 0.927, 5e-4); near(sols[1], 2.21, 5e-3); near(sols[2], 7.21, 5e-3); near(sols[3], 8.50, 5e-3);
for (const s of sols) { near(Math.sin(s), k, 1e-12); ok(s >= 0 && s <= 4 * P); }
// symmetry about x = pi/2: the pair is mirrored
near((sols[0] + sols[1]) / 2, P / 2, 1e-12); near((sols[2] + sols[3]) / 2, 5 * P / 2, 1e-12);
function ok(c) { if (!c) throw new Error('check failed'); }
const g = frame({ ox: 70, oy: 290, sx: 60, sy: 100, xmin: 0, xmax: 4 * P, ymin: -1.3, ymax: 1.3, lx: 1000, ly: 0.5, gx: P / 2, gy: 0.5, xl: '', size: 15 });
const { X, Y } = g, o = [];
o.push(key(70, 125, [[C.rust, 'solutions in [0, 2π]'], [C.blue, 'add 2π']], { size: 16 }));
o.push(g.base);
o.push(dash(X(P / 2), Y(1.3), X(P / 2), Y(-1.3), C.muted, 2), dash(X(5 * P / 2), Y(1.3), X(5 * P / 2), Y(-1.3), C.muted, 2));
o.push(g.clipped(curve(Math.sin, 0, 4 * P, X, Y, C.tealDark, { w: 4.5 })));
o.push(line(X(0), Y(k), X(4 * P), Y(k), C.olive, 2.5));
sols.forEach((s, i) => { const c = i % 2 === 0 || true ? (i < 2 ? C.rust : C.blue) : C.blue; o.push(dash(X(s), Y(k), X(s), Y(-1.3), c, 2.5), dot(X(s), Y(k), c, 8)); });
o.push(g.labels);
// pi labels on the bottom edge
for (let m = 1; m <= 4; m++) o.push(t(X(m * P), Y(-1.3) + 22, m === 1 ? 'π' : m + 'π', { size: 15, anchor: 'middle', fill: C.muted }));
sols.forEach((s, i) => o.push(t(X(s), Y(-1.3) + 52, s.toFixed(s < 1 ? 3 : 2), { size: 16, weight: 700, anchor: 'middle', fill: i < 2 ? C.rust : C.blue })));
o.push(t(X(4 * P) + 34, Y(-1.3) + 22, 'x', { size: 19, weight: 700, italic: true }));
o.push(halo(X(P / 2) + 8, Y(1.3) + 22, 'x = π/2', { size: 14, fill: C.muted }), halo(X(5 * P / 2) + 8, Y(1.3) + 22, 'x = 5π/2', { size: 14, fill: C.muted }));
o.push(halo(X(4 * P) - 6, Y(k) - 10, 'y = 0.8', { size: 15, weight: 700, fill: C.olive, anchor: 'end' }));
export const figures = [ibfig('01-sin-symmetry', '### Example 3: finding every solution from one',
  S(515, 'Solving sin x = 0.8 on [0, 4π] by symmetry', o.join('\n')),
  'Graph of y = sin x from 0 to 4π with the horizontal line y = 0.8. The four solutions are 0.927, 2.21, 7.21 and 8.50, shown as dots with dashed drop lines. The first two are mirror images about the line x = π/2, and the last two are those plus 2π.',
  'sin x = 0.8: α = 0.927, then π − α = 2.21; adding 2π gives 7.21 and 8.50.')];
