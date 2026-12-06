// IB AA 4.12 standardization: notes' mini-example, 5% under 20 minutes and 20% over 35 minutes (two unknowns).
import { C, S, ibfig, t, panel, steps, ck, near, key } from './_ib-aa-helpers.mjs';
import { Phi, ncdf, bell } from './_ib-aa-stats4b.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-4-12';
const invZ = (p) => { let a = -10, b = 10; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Phi(m) < p) a = m; else b = m; } return (a + b) / 2; };
const z1 = invZ(0.05), z2 = invZ(0.8);
near(z1, -1.6449, 5e-5); near(z2, 0.8416, 5e-5);
const sigma = (35 - 20) / (z2 - z1); near(sigma, 6.03, 0.005); near(15 / 2.4865, 6.0326, 1e-3);
const mu = 20 - z1 * sigma; near(mu, 29.9, 0.05); near(35 - z2 * sigma, mu, 1e-9);
near(ncdf(20, mu, sigma), 0.05, 1e-9); near(1 - ncdf(35, mu, sigma), 0.2, 1e-9);
const lo = mu - 3.5 * sigma, hi = mu + 3.5 * sigma;
let o = panel(20, 110, 520, 360, '#ffffff');
const B = bell({ x0: 40, y0: 380, w: 480, h: 200, mu, s: sigma, shades: [{ a: lo, b: 20, fill: C.rust }, { a: 35, b: hi, fill: C.mustard }], ticks: [{ v: 20, label: '20', bold: true }, { v: mu, label: 'μ ≈ 29.9' }, { v: 35, label: '35', bold: true }], drops: [20, mu, 35] });
o += B.svg;
o += t(B.X(15.5), 330, '0.05', { size: 17, weight: 700, anchor: 'middle', fill: C.rust });
o += t(B.X(42), 330, '0.20', { size: 17, weight: 700, anchor: 'middle', fill: C.olive });
o += key(50, 440, [[C.rust, '5% under 20 min'], [C.mustard, '20% over 35 min']], { size: 16 });
o += steps(560, 110, 320, 'Two unknowns', [
  ['Area 0.05: z = −1.6449', { size: 16 }], ['20 = μ − 1.6449σ', { size: 16 }],
  ['Area 0.80: z = 0.8416', { size: 16 }], ['35 = μ + 0.8416σ', { size: 16 }],
  ['Subtract: 15 = 2.4865σ', { size: 16 }], ['σ = 6.03 minutes', { size: 17, weight: 700, fill: C.rust }],
  ['μ = 20 + 1.6449 × 6.0326', { size: 16 }], ['μ = 29.9 minutes', { size: 17, weight: 700, fill: C.rust }],
], { size: 18 }).svg;
export const figures = [ibfig('01-two-unknowns', '## Worked example 4: both parameters unknown',
  S(500, 'Finding μ and σ from two tail areas', o),
  'A normal curve with 5% of the area below 20 minutes and 20% of the area above 35 minutes. Using z-values of −1.6449 and 0.8416 gives two equations, so σ = 6.03 minutes and μ = 29.9 minutes.',
  'Times with 5% under 20 minutes and 20% over 35 minutes: z = −1.6449, z = 0.8416, σ = 6.03 minutes, μ = 29.9 minutes.')];
