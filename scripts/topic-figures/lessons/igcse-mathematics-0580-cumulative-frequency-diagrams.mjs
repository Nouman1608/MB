// Cambridge IGCSE Mathematics 0580 9.6 cumulative frequency diagrams: the notes' apples (n = 80).
import { C, S, fig, t, plane, curve, dot, halo, steps, ck, near, pchip, solveX, clip } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'igcse-mathematics-0580-cumulative-frequency-diagrams';
export const needles = ['Masses of 80 apples', '(140, 16), (160, 40), (180, 68)'];
const xs = [100, 120, 140, 160, 180, 200], freq = [4, 12, 24, 28, 12];
const cf = [0]; freq.forEach((f) => cf.push(cf[cf.length - 1] + f));
ck(cf.join(','), [0, 4, 16, 40, 68, 80].join(',')); const n = cf[5]; ck(n, 80);
// the curve is drawn through the notes' readings (143, 20) and (174, 60) as well as the plotted points, so the dashed lines meet the axis at the printed values
const f = pchip([100, 120, 140, 143, 160, 174, 180, 200], [0, 4, 16, 20, 40, 60, 68, 80]);
const med = solveX(f, 40, 140, 180), lq = solveX(f, 20, 140, 160), uq = solveX(f, 60, 160, 180);
near(med, 160, 1e-6); near(lq, 143, 0.01); near(uq, 174, 0.01);
const sx = 4.6, sy = 4.2, ox = 70 - 100 * sx, oy = 440;
const g = plane({ ox, oy, sx, sy, xmin: 100, xmax: 200, ymin: 0, ymax: 80, lx: 20, ly: 20, gx: 10, gy: 10, xl: 'mass m (g)', xlx: 46, yl: 'cumulative frequency' });
const X = g.X, Y = g.Y;
const o = [g.svg];
// reading lines (dashed): horizontals stop at the curve, then drop to the axis
const rd = (v, x, col) => `<path d="M${X(100)},${Y(v)} L${X(x)},${Y(v)} L${X(x)},${Y(0)}" fill="none" stroke="${col}" stroke-width="2.5" stroke-dasharray="7 6"/>`;
o.push(rd(20, lq, C.tealDark), rd(40, med, C.olive), rd(60, uq, C.tealDark));
o.push(curve(f, 100, 200, X, Y, C.rust, { step: 0.5, w: 4 }));
xs.forEach((x, i) => o.push(dot(X(x), Y(cf[i]), C.mustard, 6.5)));
o.push(g.lab);
o.push(halo(X(lq), Y(0) + 52, 'LQ', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(halo(X(med), Y(0) + 52, 'median', { size: 17, weight: 700, anchor: 'middle', fill: C.olive }));
o.push(halo(X(uq), Y(0) + 52, 'UQ', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(steps(590, 130, 280, 'Apples, n = 80', [
  ['Median: height 40', { weight: 700, fill: C.olive }], ['→ 160 g', { indent: 14 }],
  ['LQ: height 20', { weight: 700, fill: C.tealDark }], ['→ about 143 g', { indent: 14 }],
  ['UQ: height 60', { weight: 700, fill: C.tealDark }], ['→ about 174 g', { indent: 14 }],
  ['IQR ≈ 174 − 143 = 31 g', { weight: 700, fill: C.rust }],
  ['Readings are estimates.', { size: 15, fill: C.muted }],
], { size: 19 }).svg);
export const figures = [fig('01-apples-cumulative-curve', '## Reading the median, quartiles and IQR (E9.6.2)',
  S(540, 'Reading quartiles from a cumulative frequency curve', o.join('\n')),
  'A cumulative frequency curve of the masses of 80 apples through the points (100, 0), (120, 4), (140, 16), (160, 40), (180, 68) and (200, 80). Dashed lines read the lower quartile at height 20 as about 143 grams, the median at height 40 as 160 grams, and the upper quartile at height 60 as about 174 grams.',
  'Cumulative frequency curve for 80 apples: median 160 g, lower quartile about 143 g, upper quartile about 174 g, so IQR ≈ 31 g.')];
