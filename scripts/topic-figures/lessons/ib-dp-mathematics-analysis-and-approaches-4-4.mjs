// IB AA 4.4: the notes' worked reminder: used cars, y = -1.48x + 19.4 (x in years, y in thousand dollars), data range 1 to 8 years.
import { C, S, ibfig, t, dot, halo, steps, ck, near, frame, lineXY, rect, key } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-4-4';
const a = -1.48, b = 19.4, f = (x) => a * x + b;
near(f(5.5), 11.26, 1e-9); near(f(5.5), 11.3, 0.05);
const g = frame({ ox: 90, oy: 130 + 20 * 12, sx: 28, sy: 12, xmin: 0, xmax: 16, ymin: -8, ymax: 20, lx: 2, ly: 4, skipX: [16] });
const { X, Y } = g;
const o = [g.base];
o.push(rect(X(1), Y(20), X(8) - X(1), Y(-8) - Y(20), 'rgba(181,211,207,0.35)', C.tealDark, 2));
o.push(g.clipped(lineXY(g, a, b, C.muted, 3.5, 0, 16, '10 8') + lineXY(g, a, b, C.rust, 5, 1, 8)));
o.push(dot(X(5.5), Y(f(5.5)), C.mustard, 9));
o.push(g.labels);
o.push(halo(X(5.2), Y(f(5.5)) + 44, '5.5 years:', { size: 16, weight: 700, anchor: 'end' }));
o.push(halo(X(5.2), Y(f(5.5)) + 64, 'about 11.3', { size: 16, weight: 700, anchor: 'end' }));
o.push(halo(X(9.2), Y(10.5), 'extrapolation', { size: 16, weight: 700, fill: C.muted }));
o.push(halo(X(9.2), Y(9.1), '(unreliable)', { size: 16, weight: 700, fill: C.muted }));
o.push(key(580, 378, [[C.tealLight, 'data range (1 to 8 years)']], { size: 15 }));
o.push(key(580, 410, [[C.rust, 'line inside the data']], { size: 15 }));
o.push(key(580, 442, [[C.muted, 'extrapolation (dashed)']], { size: 15 }));
o.push(steps(570, 130, 310, 'Used cars, GDC output', [
  ['r ≈ −0.994', { size: 16 }], ['y ≈ −1.48x + 19.4', { size: 16, weight: 700 }],
  ['x: age (years)', { size: 16 }], ['y: price (thousand $)', { size: 16 }],
  ['5.5 years: about 11.3', { size: 16 }],
], { size: 17 }).svg);
export const figures = [ibfig('01-regression-prediction', '## The regression line of y on x',
  S(540, 'Regression line y = −1.48x + 19.4 for used cars', o.join('\n')),
  'Graph of price in thousand dollars against age in years for the line y = −1.48x + 19.4. The part inside the data range of 1 to 8 years is solid, with a prediction of about 11.3 at 5.5 years. The dashed continuation outside the data range is extrapolation and falls below zero.',
  'Used cars: y ≈ −1.48x + 19.4. Predicting at 5.5 years (about 11.3 thousand dollars) is interpolation; continuing the line outside 1 to 8 years is extrapolation.')];
