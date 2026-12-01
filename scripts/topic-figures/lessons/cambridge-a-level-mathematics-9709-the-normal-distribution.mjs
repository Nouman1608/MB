// Figure for Cambridge A Level Mathematics 9709, 5.5 The normal distribution: X ~ N(12, 3^2), P(10 < X < 15) (the notes' first mini-example).
import { svg, panel, t, C } from '../style.mjs';
import { dash } from '../shapes.mjs';
import { W, frame, axesAt, curve, area, normPdf, Phi, near } from '../cambridge-a-level-maths-helpers.mjs';

export const slug = 'cambridge-a-level-mathematics-9709-the-normal-distribution';

function between() {
  const mu = 12, sd = 3;
  const zLo = (10 - mu) / sd, zHi = (15 - mu) / sd;
  near(Number(zLo.toFixed(3)), -0.667); near(zHi, 1);
  const p = Phi(zHi) - Phi(zLo);
  near(Number(p.toFixed(3)), 0.589);
  near(Math.round(300 * 0.589), 177);
  const f = normPdf(mu, sd);
  const g = frame(80, 380, 700, 240, 1.5, 22.5, 0, 0.15);
  const o = [];
  o.push(area(g, f, () => 0, 10, 15, C.teal, { opacity: 0.85 }));
  o.push(axesAt(g, { cx: 1.5, xl: 'X', yl: '', xlOff: [0, 36], ylOff: [0, 0] }));
  o.push(curve(g, f, 1.5, 22.5, { stroke: C.blue, w: 5 }));
  [[10, '10', `z = −${Math.abs(zLo).toFixed(3)}`], [12, '12', 'mean'], [15, '15', 'z = 1']].forEach(([x, a, b]) => {
    o.push(dash(g.X(x), g.Y(0), g.X(x), g.Y(f(x)), x === 12 ? 'none' : C.ink, 2));
    o.push(t(g.X(x), g.Y(0) + 24, a, { size: 17, weight: 700, anchor: 'middle' }));
    o.push(t(g.X(x), g.Y(0) + 46, b, { size: 15, anchor: 'middle', fill: x === 12 ? C.olive : C.muted }));
  });
  o.push(t(g.X(12.5), g.Y(0.05), 'P(10 &lt; X &lt; 15)', { size: 18, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(g.X(12.5), g.Y(0.05) + 24, '= 0.589', { size: 18, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(g.X(22), g.Y(0.135), 'X ~ N(12, 3²)', { size: 20, weight: 700, fill: C.blue, anchor: 'end' }));
  o.push(panel(60, 466, 780, 190));
  const L = (y, s, o2 = {}) => t(80, y, s, { size: 17, ...o2 });
  o.push(L(500, 'Standardise with numbers shown: z = (x − 12) ÷ 3.', { weight: 700 }));
  o.push(L(530, 'z-values: (10 − 12) ÷ 3 = −0.667 and (15 − 12) ÷ 3 = 1.'));
  o.push(L(560, 'P(10 &lt; X &lt; 15) = Φ(1) − (1 − Φ(0.667)) ≈ 0.589.', { fill: C.tealDark, weight: 700 }));
  o.push(L(594, 'A sample of 300 is expected to contain 300 × 0.589 ≈ 177 such values.', { fill: C.rust }));
  o.push(L(630, 'The sketch shows at once whether the answer should be more or less than 0.5.', { size: 15, fill: C.muted }));
  return svg(W, 690, 'Probability between two values of a normal variable', o.join('\n'));
}

export const figures = [
  { name: '01-probability-between', after: '## Type 1: finding a probability', svg: between(),
    alt: 'A bell curve for X distributed N(12, 3 squared), with the region between 10 and 15 shaded. The z-values are minus 0.667 at 10 and 1 at 15, and the shaded probability is about 0.589. Working shows the standardisation and that a sample of 300 is expected to contain about 177 such values.',
    caption: 'For X ~ N(12, 3²), P(10 < X < 15) ≈ 0.589, from z = −0.667 and z = 1.' },
];
