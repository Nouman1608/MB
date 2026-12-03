// Figures for Cambridge O Level Statistics (4040), Effect of adding or multiplying by a constant (6.1).
// Numbers are the lesson's Worked example 3: ratings with mean 6.3 and sd 1.8, reversed with y = 11 - x.
import { C, svg, t } from '../style.mjs';
import { line, rect, note } from '../shapes.mjs';
import { lin, tc, fx } from '../o-level-statistics-helpers.mjs';

export const slug = 'cambridge-o-level-statistics-4040-effect-of-adding-or-multiplying-by-a-constant';
const W = 900;
const mean = 6.3, sd = 1.8;
const nm = 11 - mean, nsd = Math.abs(-1) * sd;
if (Math.abs(nm - 4.7) > 1e-9 || nsd !== 1.8) throw new Error('reverse');

function reversed() {
  const o = [];
  const x0 = 90, x1 = 810;
  const sx = lin(1, 10, x0, x1);
  const row = (y, m, s, col, fillCol, label, sub) => {
    o.push(t(60, y - 92, label, { size: 19, weight: 700, fill: col }));
    o.push(t(60, y - 66, sub, { size: 15, fill: C.muted }));
    o.push(rect(sx(m - s), y - 18, sx(m + s) - sx(m - s), 36, fillCol, col, 2.5, 6));
    o.push(line(x0, y + 40, x1, y + 40, C.ink, 3));
    for (let v = 1; v <= 10; v++) { o.push(line(sx(v), y + 40, sx(v), y + 48, C.ink, 2)); o.push(tc(sx(v), y + 70, v, { size: 15, fill: C.muted })); }
    o.push(line(sx(m), y - 30, sx(m), y + 40, col, 4));
    o.push(tc(sx(m), y - 38, 'mean ' + fx(m, 1), { size: 16, weight: 700, fill: col }));
    o.push(tc(sx(m - s / 2), y + 6, '−' + fx(s, 1), { size: 15, weight: 700, fill: col }));
    o.push(tc(sx(m + s / 2), y + 6, '+' + fx(s, 1), { size: 15, weight: 700, fill: col }));
  };
  row(240, mean, sd, C.blue, '#cfd9e8', 'Original ratings x', 'mean 6.3, standard deviation 1.8 (shaded band is the mean ± 1 sd)');
  row(440, nm, nsd, C.rust, '#e9d8cc', 'Reversed ratings y = 11 − x', 'new mean 11 − 6.3 = 4.7, standard deviation |−1| × 1.8 = 1.8');
  const n = note(60, 560, 780, [
    'The mean is reflected about the middle of the scale: it moves from 6.3 to 4.7.',
    ['The spread is unchanged: reversing the order keeps the distances between scores.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 560 + n.height + 36, 'Reversing a scale: the mean moves, the spread stays', o.join('\n'));
}

export const figures = [
  { name: '01-reversed-scale', after: '## Reversed scales', svg: reversed(),
    alt: 'Two number lines from 1 to 10. The first shows ratings x with mean 6.3 and a shaded band of one standard deviation, 1.8, either side. The second shows reversed ratings y equals 11 minus x, with mean 4.7 and a band of the same width, standard deviation 1.8. The mean moves from 6.3 to 4.7 but the spread is unchanged.',
    caption: 'y = 11 − x reflects the mean (6.3 becomes 4.7) but leaves the standard deviation at 1.8.' },
];
