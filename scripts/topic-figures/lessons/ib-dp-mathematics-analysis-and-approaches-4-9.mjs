// IB AA 4.9 normal distribution: notes' reminders, X ~ N(12.4, 1.8^2): P(X > 15) and the middle 90%.
import { C, S, ibfig, t, panel, ck, near, key } from './_ib-aa-helpers.mjs';
import { Phi, ncdf, bell } from './_ib-aa-stats4b.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-4-9';
const mu = 12.4, s = 1.8;
const pTail = 1 - ncdf(15, mu, s); near(pTail, 0.0743, 0.00005); near(300 * pTail, 22.3, 0.05);
// inverse normal by bisection on our own cdf
const inv = (p) => { let a = mu - 8 * s, b = mu + 8 * s; for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (ncdf(m, mu, s) < p) a = m; else b = m; } return (a + b) / 2; };
const kHi = inv(0.95), kLo = inv(0.05); near(kHi, 15.4, 0.05); near(kLo, 9.44, 0.005); near((kHi + kLo) / 2, mu, 1e-9);
near(ncdf(kHi, mu, s) - ncdf(kLo, mu, s), 0.9, 1e-9);
let o = panel(20, 110, 430, 330, '#ffffff') + panel(470, 110, 410, 330, '#ffffff');
const A = bell({ x0: 50, y0: 360, w: 370, h: 170, mu, s, shades: [{ a: 15, b: mu + 3.5 * s, fill: C.rust }], ticks: [{ v: mu, label: '12.4', bold: true }, { v: 15, label: '15', bold: true }], drops: [mu] });
o += A.svg + t(235, 148, 'P(X > 15) = 0.0743', { size: 20, weight: 700, anchor: 'middle' });
o += t(235, 410, 'about 300 × 0.0743 ≈ 22.3 seedlings', { size: 16, anchor: 'middle', fill: C.muted });
const B = bell({ x0: 495, y0: 360, w: 360, h: 170, mu, s, shades: [{ a: mu - 3.5 * s, b: kLo, fill: C.rust }, { a: kLo, b: kHi, fill: C.teal }, { a: kHi, b: mu + 3.5 * s, fill: C.rust }], ticks: [{ v: kLo, label: '9.44', bold: true }, { v: mu, label: '12.4' }, { v: kHi, label: '15.4', bold: true }], drops: [kLo, mu, kHi] });
o += B.svg + t(675, 148, 'Middle 90%: 9.44 to 15.4', { size: 20, weight: 700, anchor: 'middle' });
o += t(675, 410, 'area 0.05 in each tail', { size: 16, anchor: 'middle', fill: C.muted });
o += key(40, 476, [[C.rust, 'shaded tail area'], [C.teal, 'middle 90%']], { size: 16 });
export const figures = [ibfig('01-normal-tail-and-middle', '## Diagrammatic representation',
  S(500, 'X ~ N(12.4, 1.8²): a tail and the middle 90%', o),
  'Two normal curves for X ~ N(12.4, 1.8 squared). Left: the area to the right of 15 is shaded, P(X > 15) = 0.0743. Right: the middle 90% lies between 9.44 and 15.4, with area 0.05 in each tail.',
  'X ~ N(12.4, 1.8²): P(X > 15) = 0.0743, and the middle 90% runs from 9.44 to 15.4.')];
