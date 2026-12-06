import { C, svg, panel, t, rt, line, dash, make, capH, cellV, arrow, ray } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-capacitors-and-capacitance');
export { slug, figures };
{
  const X0 = 110, X1 = 640, YT = 250, YB = 440, c1 = 270, c2 = 480;
  let b = panel(30, 110, 840, 440);
  b += line(X0, YT, c1 - 8, YT) + line(c1 + 8, YT, c2 - 8, YT) + line(c2 + 8, YT, X1, YT);
  b += line(X1, YT, X1, YB) + line(X1, YB, X0, YB) + line(X0, YT, X0, 345 - 7) + line(X0, 345 + 7, X0, YB);
  b += cellV(X0, 345) + capH(c1, YT) + capH(c2, YT);
  b += t(X0 - 14, 330, '+', { size: 22, weight: 700, anchor: 'end' }) + t(X0 + 20, 380, '12 V', { size: 20, weight: 700 });
  b += t(c1, YT - 44, '2.0 μF', { size: 20, weight: 700, anchor: 'middle' }) + t(c2, YT - 44, '6.0 μF', { size: 20, weight: 700, anchor: 'middle' });
  b += t(c1, YT + 52, 'V = 9.0 V', { size: 19, weight: 700, anchor: 'middle', fill: C.rust }) + t(c2, YT + 52, 'V = 3.0 V', { size: 19, weight: 700, anchor: 'middle', fill: C.rust });
  b += t(c1, YT + 80, 'Q = 18 μC', { size: 18, anchor: 'middle' }) + t(c2, YT + 80, 'Q = 18 μC', { size: 18, anchor: 'middle' });
  b += t(375, 360, 'Same charge on each; the p.d.s add to 12 V', { size: 18, weight: 700, anchor: 'middle' });
  b += t(375, 392, '(inverse ratio of the capacitances)', { size: 17, fill: C.muted, anchor: 'middle' });
  b += t(375, 500, 'C = (2.0 × 6.0)/(2.0 + 6.0) = 1.5 μF     Q = 1.5 μF × 12 V = 18 μC', { size: 17, anchor: 'middle', fill: C.muted });
  b += t(375, 528, 'V = Q/C: 18/2.0 = 9.0 V and 18/6.0 = 3.0 V', { size: 17, anchor: 'middle', fill: C.muted });
  b += panel(670, 150, 170, 150) + t(755, 185, 'Series', { size: 19, weight: 700, anchor: 'middle' }) + t(755, 215, 'same Q', { size: 17, anchor: 'middle' }) + rt(755, 243, 'V = V_{1} + V_{2}', { size: 17, anchor: 'middle' }) + rt(755, 275, '1/C = 1/C_{1} + 1/C_{2}', { size: 15, anchor: 'middle' });
  add('01-series-capacitors-example',
    svg(900, 580, 'Capacitors in series share p.d., not charge', b),
    'Circuit of a 12 V supply with a 2.0 microfarad and a 6.0 microfarad capacitor in series. Each capacitor carries the same charge of 18 microcoulombs. The p.d. across the 2.0 microfarad capacitor is 9.0 V and across the 6.0 microfarad capacitor is 3.0 V, which add to 12 V. The combined capacitance is 1.5 microfarad.',
    'Capacitors in series carry the same charge but unequal p.d.s: 9.0 V across 2.0 μF and 3.0 V across 6.0 μF on a 12 V supply (1.5 μF in total).',
    '## Deriving the series formula');
}
