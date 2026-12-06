// IB AA 2.10: increasing meets decreasing -> one solution (notes: e^x = -x and 3^x = 4 - x).
import { C, S, ibfig, t, dot, halo, ck, near, ok, curve, frame, lineXY, dash } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-2-10';
const bis = (h, a, b) => { for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (h(a) * h(m) <= 0) b = m; else a = m; } return (a + b) / 2; };
const x1 = bis((x) => Math.exp(x) + x, -2, 1); near(x1, -0.567, 0.0005); ck(Math.round(x1 * 1000) / 1000, -0.567);
const x2 = bis((x) => 3 ** x - 4 + x, -1, 2); near(x2, 1, 1e-9); ck(3 ** 1, 3); ck(4 - 1, 3);
// monotonic check: e^x + x strictly increasing, 3^x + x strictly increasing => at most one root
for (let x = -2; x < 2; x += 0.01) { ok(Math.exp(x + 0.01) + x + 0.01 > Math.exp(x) + x); ok(3 ** (x + 0.01) + x + 0.01 > 3 ** x + x); }
const o = [];
function panel(x0, xmin, xmax, ymin, ymax, sx, sy, f, g, xl, lab1, lab2, root, rl, ticks) {
  const gp = frame({ ox: x0 - xmin * sx, oy: 150 + ymax * sy, sx, sy, xmin, xmax, ymin, ymax, lx: 1, ly: ticks });
  const { X, Y } = gp;
  o.push(gp.base);
  o.push(gp.clipped(curve(f, xmin, xmax, X, Y, C.tealDark, { w: 4.5, step: 0.01 }) + lineXY(gp, g.m, g.c, C.rust, 4.5)));
  o.push(dash(X(root[0]), Y(root[1]), X(root[0]), Y(0), C.ink, 2));
  o.push(dot(X(root[0]), Y(root[1]), C.mustard, 8));
  o.push(gp.labels);
  return { gp, X, Y };
}
const A = panel(70, -2, 1.5, -1, 3, 95, 60, Math.exp, { m: -1, c: 0 }, 'x', 0, 0, [x1, -x1], '', 1);
o.push(halo(A.X(0.2), A.Y(2.6), 'y = eˣ', { size: 17, weight: 700, fill: C.tealDark }));
o.push(halo(A.X(-1.9), A.Y(2.55), 'y = −x', { size: 17, weight: 700, fill: C.rust }));
o.push(halo(A.X(x1), A.Y(-0.5), 'x ≈ −0.567', { size: 17, weight: 700, anchor: 'middle' }));
o.push(t(70 + 3.5 * 95 / 2, 118, 'eˣ = −x', { size: 21, weight: 700, anchor: 'middle' }));
const B = panel(520, -1, 2.5, -1, 5, 95, 40, (x) => 3 ** x, { m: -1, c: 4 }, 'x', 0, 0, [x2, 3], '', 1);
o.push(halo(B.X(1.75), B.Y(4.2), 'y = 3ˣ', { size: 17, weight: 700, fill: C.tealDark }));
o.push(halo(B.X(0.1), B.Y(4.65), 'y = 4 − x', { size: 17, weight: 700, fill: C.rust }));
o.push(halo(B.X(1), B.Y(-0.5), 'x = 1', { size: 17, weight: 700, anchor: 'middle' }));
o.push(t(520 + 3.5 * 95 / 2, 118, '3ˣ = 4 − x', { size: 21, weight: 700, anchor: 'middle' }));
o.push(t(450, 465, 'One side increasing, the other decreasing: at most one solution.', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark }));
export const figures = [ibfig('01-one-solution', '## Graphical method with technology',
  S(490, 'Counting solutions without solving', o.join('\n')),
  'Two graph panels. Left: y = e^x increasing and y = −x decreasing meet once, at x ≈ −0.567. Right: y = 3^x increasing and y = 4 − x decreasing meet once, at x = 1 where both equal 3.',
  'An increasing graph and a decreasing graph meet at most once: eˣ = −x has one solution (x ≈ −0.567) and 3ˣ = 4 − x has one solution (x = 1).')];
