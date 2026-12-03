// Figure for Cambridge A Level Mathematics 9709, 6.1 The Poisson distribution: Po(3) (the notes' mini-examples:
// 0.6 faults per metre over 5 m, and the Poisson approximation to B(120, 0.025)).
import { svg, panel, t, C } from '../style.mjs';
import { line } from '../shapes.mjs';
import { W, frame, near } from '../cambridge-a-level-maths-helpers.mjs';

export const slug = 'cambridge-a-level-mathematics-9709-the-poisson-distribution';

function po3() {
  const lam = 0.6 * 5; near(lam, 3);                      // faults at 0.6 per metre over 5 m
  near(120 * 0.025, 3);                                   // B(120, 0.025): np = 3
  const pmf = (r) => { let f = 1; for (let i = 2; i <= r; i++) f *= i; return Math.exp(-lam) * lam ** r / f; };
  near(Number(pmf(0).toFixed(4)), 0.0498);                // P(no faults in 5 m) = e^-3
  near(Number(pmf(1).toFixed(3)), 0.149);                 // P(X = 1) = 3e^-3
  near(pmf(1), 3 * Math.exp(-3));
  const g = frame(100, 400, 700, 250, -0.5, 10.5, 0, 0.25);
  const o = [];
  [0.05, 0.1, 0.15, 0.2, 0.25].forEach((v) => {
    o.push(line(g.X(-0.5), g.Y(v), g.X(10.5), g.Y(v), '#dfe8e6', 1.5));
    o.push(t(g.X(-0.5) - 10, g.Y(v) + 5, v.toFixed(2), { size: 14, anchor: 'end', fill: C.muted }));
  });
  o.push(line(g.X(-0.5), g.Y(0), g.X(10.5), g.Y(0), C.ink, 3));
  for (let r = 0; r <= 10; r++) {
    const hi = r <= 1;
    const x = g.X(r) - 21, h = g.Y(0) - g.Y(pmf(r));
    o.push(`<rect x="${x}" y="${g.Y(pmf(r))}" width="42" height="${h}" fill="${hi ? C.mustard : C.teal}" stroke="${C.ink}" stroke-width="2.5"/>`);
    o.push(t(g.X(r), g.Y(0) + 26, String(r), { size: 17, weight: 700, anchor: 'middle' }));
  }
  o.push(t(g.X(0), g.Y(pmf(0)) - 12, '0.0498', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(g.X(1), g.Y(pmf(1)) - 12, '0.149', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(g.X(10.4), g.Y(0) + 52, 'r (number of events)', { size: 16, fill: C.muted, anchor: 'end' }));
  o.push(t(g.X(10.4), g.Y(0.23), 'X ~ Po(3)', { size: 22, weight: 700, fill: C.blue, anchor: 'end' }));
  o.push(t(g.X(10.4), g.Y(0.23) + 24, 'P(X = r)', { size: 16, fill: C.muted, anchor: 'end' }));
  o.push(panel(60, 474, 780, 196));
  const L = (y, s, o2 = {}) => t(80, y, s, { size: 17, ...o2 });
  o.push(L(508, 'P(X = r) = e^(−λ) λʳ / r!,  and the mean and variance are both λ.', { weight: 700 }));
  o.push(L(540, 'Faults at 0.6 per metre: in 5 m the mean is 3, so P(no faults in 5 m) = e⁻³ = 0.0498.'));
  o.push(L(572, 'B(120, 0.025): n = 120 &gt; 50 and np = 3 &lt; 5, so use Po(3).'));
  o.push(L(602, 'Then P(X = 1) ≈ 3e⁻³ = 0.149.', { weight: 700, fill: C.tealDark }));
  o.push(L(642, 'Gold bars: P(X = 0) = 0.0498 and P(X = 1) = 0.149, as calculated above.', { size: 15, fill: C.muted }));
  return svg(W, 700, 'The Poisson distribution with mean 3', o.join('\n'));
}

export const figures = [
  { name: '01-po3-bar-chart', after: '## The Poisson formula', svg: po3(),
    alt: 'Bar chart of P(X = r) for X distributed Poisson with mean 3, for r from 0 to 10. The bar at r equals 0, with height e to the minus 3 which is 0.0498, and the bar at r equals 1, with height 3e to the minus 3 which is 0.149, are highlighted. Working shows a rate of 0.6 faults per metre over 5 metres giving mean 3, and Po(3) as the approximation to B(120, 0.025).',
    caption: 'X ~ Po(3): P(X = 0) = e⁻³ = 0.0498 and P(X = 1) = 3e⁻³ = 0.149.' },
];
