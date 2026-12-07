import { C, svg, panel, t, rt, ray, dash, line, make, rect } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-potential-difference-and-power');
export { slug, figures };
{
  let b = panel(30, 100, 840, 460);
  b += t(450, 138, 'Power in 20 Ω and 30 Ω resistors connected to 10 V', { size: 19, weight: 700, anchor: 'middle' });
  const base = 440, s = 50;
  b += line(90, base, 810, base, C.ink, 3);
  const bar = (x, P0, col, lab) => rect(x, base - P0 * s, 90, P0 * s, col, C.ink, 2.5) + t(x + 45, base - P0 * s - 10, P0.toFixed(P0 < 1 ? 2 : 1) + ' W', { size: 17, weight: 700, anchor: 'middle' }) + t(x + 45, base + 26, lab, { size: 17, weight: 700, anchor: 'middle' });
  b += bar(170, 0.8, C.teal, '20 Ω') + bar(290, 1.2, C.sand, '30 Ω') + bar(510, 5.0, C.teal, '20 Ω') + bar(630, 3.3, C.sand, '30 Ω');
  b += t(300, 515, 'Series: same current', { size: 17, weight: 700, anchor: 'middle' }) + t(300, 539, 'I = 0.20 A, P = I²R: larger R, more power', { size: 15, anchor: 'middle' });
  b += t(620, 515, 'Parallel: same p.d.', { size: 17, weight: 700, anchor: 'middle' }) + t(620, 539, 'P = V²/R: smaller R, more power', { size: 15, anchor: 'middle' });
  add('01-series-and-parallel-power',
    svg(900, 600, 'Power in series and parallel resistors', b),
    'A bar chart of power in a 20 ohm and a 30 ohm resistor on 10 volts. In series the powers are 0.80 W and 1.2 W; in parallel they are 5.0 W and 3.3 W.',
    'On 10 V, 20 Ω and 30 Ω in series share I = 0.20 A and the larger resistor gets more power (0.80 W and 1.2 W); in parallel they share the p.d. and the smaller resistor gets more (5.0 W and 3.3 W).',
    '## Worked example 2: series versus parallel');
}
