// Cambridge IGCSE Mathematics 0580 sketching curves: the notes' examples x^2 + 8x + 10 = (x + 4)^2 - 6 (min (-4, -6)) and -x^2 + 6x - 2 = -(x - 3)^2 + 7 (max (3, 7)).
import { C, S, fig, t, plane, curve, clip, dot, halo, ck, near } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-sketching-curves';
export const needles = ['x² + 8x + 10', '(x + 4)² − 6', '−x² + 6x − 2', '(3, 7)'];
const f1 = (x) => x * x + 8 * x + 10, f2 = (x) => -x * x + 6 * x - 2;
// completed-square forms from the notes, checked at several x
[-9, -4, 0, 1.5, 2].forEach((x) => { near(f1(x), (x + 4) ** 2 - 6, 1e-9); near(f2(x), -((x - 3) ** 2) + 7, 1e-9); });
ck(f1(-4), -6); ck(f2(3), 7); ck(f1(0), 10); ck(f2(0), -2);
const sx = 34, sy = 18, oy = 346;
const gL = plane({ ox: 50 + 9 * sx, oy, sx, sy, xmin: -9, xmax: 2, ymin: -8, ymax: 12, lx: 4, ly: 100, gx: 1, gy: 2, size: 15 });
const gR = plane({ ox: 480 + 2 * sx, oy, sx, sy, xmin: -2, xmax: 8, ymin: -8, ymax: 12, lx: 4, ly: 100, gx: 1, gy: 2, size: 15 });
const o = [gL.svg, gR.svg];
const cl = (g, xmin, xmax, f, col) => clip(g.X(xmin), g.Y(12), (xmax - xmin) * sx, 20 * sy, curve(f, xmin, xmax, g.X, g.Y, col, { step: 0.02, w: 4 }));
o.push(cl(gL, -9, 2, f1, C.rust), cl(gR, -2, 8, f2, C.tealDark));
o.push(gL.lab, gR.lab);
o.push(dot(gL.X(-4), gL.Y(-6), C.mustard, 8), dot(gL.X(0), gL.Y(10), C.mustard, 8));
o.push(dot(gR.X(3), gR.Y(7), C.mustard, 8), dot(gR.X(0), gR.Y(-2), C.mustard, 8));
o.push(halo(gL.X(-4), gL.Y(-6) + 30, '(−4, −6)', { size: 17, weight: 700, anchor: 'middle' }));
o.push(halo(gL.X(0) + 14, gL.Y(10) + 22, '(0, 10)', { size: 17, weight: 700, anchor: 'start' }));
o.push(halo(gR.X(3), gR.Y(7) - 16, '(3, 7)', { size: 17, weight: 700, anchor: 'middle' }));
o.push(halo(gR.X(0) + 14, gR.Y(-2) + 24, '(0, −2)', { size: 17, weight: 700, anchor: 'start' }));
const cx1 = 50 + 6 * sx, cx2 = 480 + 5 * sx;
o.push(t(cx1, 530, 'y = x² + 8x + 10', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(t(cx1, 558, '= (x + 4)² − 6, minimum (−4, −6)', { size: 18, anchor: 'middle' }));
o.push(t(cx2, 530, 'y = −x² + 6x − 2', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(t(cx2, 558, '= −(x − 3)² + 7, maximum (3, 7)', { size: 18, anchor: 'middle' }));
export const figures = [fig('01-turning-points', '### Worked example 3 (Extended): turning points by completing the square',
  S(580, 'Turning points from completing the square', o.join('\n')),
  'Two quadratic graphs side by side. The first, y = x² + 8x + 10, is a U shape with its minimum at (−4, −6) and crossing the y-axis at (0, 10). The second, y = −x² + 6x − 2, is an n shape with its maximum at (3, 7) and crossing the y-axis at (0, −2).',
  'x² + 8x + 10 = (x + 4)² − 6 has minimum (−4, −6); −x² + 6x − 2 = −(x − 3)² + 7 has maximum (3, 7).')];
