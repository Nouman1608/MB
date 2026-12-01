// Figures for Cambridge O Level Statistics (4040), Measures for combined sets of data (6.3).
// Numbers are the lesson's Worked example 1: classes A, B and C and the combined set of 100.
import { C, svg, t } from '../style.mjs';
import { line, rect, note } from '../shapes.mjs';
import { lin, tc, fx } from '../o-level-statistics-helpers.mjs';

export const slug = 'cambridge-o-level-statistics-4040-measures-for-combined-sets-of-data';
const W = 900;
const G = [['Class A', 20, 15, 2], ['Class B', 30, 18, 3], ['Class C', 50, 20, 4]];
let N = 0, SX = 0, SX2 = 0;
G.forEach(([, n, m, s]) => { N += n; SX += n * m; SX2 += n * (s * s + m * m); });
const cm = SX / N, cv = SX2 / N - cm * cm, cs = Math.sqrt(cv);
if (N !== 100 || SX !== 1840 || SX2 !== 35370 || fx(cm, 1) !== '18.4' || fx(cv, 2) !== '15.14' || fx(cs, 2) !== '3.89') throw new Error('combined');

function plot() {
  const o = [];
  const x0 = 200, x1 = 840;
  const sx = lin(8, 28, x0, x1);
  const rows = [...G.map(([nm, n, m, s], i) => [nm + ' (n = ' + n + ')', m, s, [C.blue, C.rust, C.olive][i], false]), ['All three (n = 100)', cm, cs, C.tealDark, true]];
  rows.forEach(([nm, m, s, col, bold], i) => {
    const y = 150 + i * 86 + (bold ? 16 : 0);
    o.push(t(40, y + 6, nm, { size: 17, weight: 700, fill: col }));
    o.push(rect(sx(m - s), y - 16, sx(m + s) - sx(m - s), 32, col + '', col, 2.5, 6).replace(/fill="[^"]*"/, 'fill="' + col + '" fill-opacity="0.22"'));
    o.push(line(sx(m), y - 26, sx(m), y + 26, col, 5));
    o.push(tc(sx(m), y - 34, 'mean ' + fx(m, 1) + ',  sd ' + fx(s, 2), { size: 15, weight: 700, fill: col }));
  });
  o.push(line(x0, 520, x1, 520, C.ink, 3));
  for (let v = 8; v <= 28; v += 2) { o.push(line(sx(v), 520, sx(v), 528, C.ink, 2)); o.push(tc(sx(v), 550, v, { size: 15, fill: C.muted })); }
  o.push(tc((x0 + x1) / 2, 582, 'Test mark', { size: 17, weight: 700 }));
  o.push(line(40, 362, 860, 362, C.panelEdge, 2).replace('<line', '<line stroke-dasharray="6 6"'));
  const n = note(40, 610, 820, [
    'Totals add: n = 100, Σx = 1840, Σx² = 35 370.',
    ['Mean 1840/100 = 18.4; variance 353.7 − 18.4² = 15.14; sd = 3.89.', { fill: C.tealDark, size: 16 }],
  ]);
  o.push(n.svg);
  return svg(W, 610 + n.height + 36, 'Combining three classes: mean and sd', o.join('\n'));
}

export const figures = [
  { name: '01-combined-groups', after: '## Worked example 1: three groups', svg: plot(),
    alt: 'Number line from 8 to 28 showing a mean marker and a band of one standard deviation either side for each group. Class A: n 20, mean 15, sd 2. Class B: n 30, mean 18, sd 3. Class C: n 50, mean 20, sd 4. The combined set of 100 has mean 18.4 and standard deviation 3.89, from totals n 100, sum of x 1840 and sum of x squared 35370.',
    caption: 'Combining three classes: the combined mean is 18.4 and the combined sd is 3.89, found from added totals.' },
];
