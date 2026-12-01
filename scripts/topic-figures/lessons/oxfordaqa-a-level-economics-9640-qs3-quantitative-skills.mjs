// QS3: Lorenz curve from quintile shares 6, 10, 15, 23, 46 (lesson section 5).
import { C, svg, t } from '../style.mjs';
import { axes, line, dot, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-a-level-economics-9640-qs3-quantitative-skills';
const W = 900;

function lorenz() {
  const o = [];
  const x0 = 110, y0 = 480, s = 3.8;
  const X = (v) => x0 + v * s, Y = (v) => y0 - v * s;
  o.push(axes(x0, y0, 420, 390, 'Cumulative % of households', 'Cumulative % of income'));
  [0, 20, 40, 60, 80, 100].forEach((v) => {
    o.push(t(X(v), y0 + 19, String(v), { size: 15, anchor: 'middle', fill: C.muted }));
    if (v > 0) o.push(t(x0 - 12, Y(v) + 5, String(v), { size: 15, anchor: 'end', fill: C.muted }));
  });
  o.push(line(X(0), Y(0), X(100), Y(100), C.muted, 2.5));
  o.push(t(X(4), Y(46), 'line of equality', { size: 15, weight: 700, fill: C.muted }));
  const pts = [[0, 0], [20, 6], [40, 16], [60, 31], [80, 54], [100, 100]];
  o.push(`<polyline points="${pts.map(([a, b]) => `${X(a)},${Y(b)}`).join(' ')}" fill="none" stroke="${C.rust}" stroke-width="4" stroke-linejoin="round"/>`);
  pts.slice(1).forEach(([a, b]) => o.push(dot(X(a), Y(b), C.mustard, 8)));
  pts.slice(1).forEach(([a, b]) => {
    if (a === 100) o.push(t(X(a) - 16, Y(b) + 5, `(${a}, ${b})`, { size: 16, weight: 700, fill: C.rust, anchor: 'end' }));
    else o.push(t(X(a) + (a === 20 ? 14 : 4), Y(b) + (a === 20 ? 16 : 30), `(${a}, ${b})`, { size: 16, weight: 700, fill: C.rust }));
  });
  const n = note(560, 130, 300, [
    'Country Z income shares',
    'Poorest fifth: 6%',
    'Second fifth: 10%',
    'Third fifth: 15%',
    'Fourth fifth: 23%',
    'Richest fifth: 46%',
    ['Cumulative: 6, 16, 31, 54, 100', { fill: C.rust, weight: 700 }],
  ]);
  o.push(n.svg);
  const yy = 130 + n.height + 34;
  ['The bigger the gap between the', 'curve and the line of equality,', 'the higher the Gini coefficient.'].forEach((s2, i) =>
    o.push(t(560, yy + i * 24, s2, { size: 16, fill: C.tealDark, weight: 700 })));
  return svg(W, 560, 'From quintile shares to a Lorenz curve', o.join('\n'));
}

export const figures = [
  { name: '01-lorenz-from-quintiles', after: '## 5. Quantile shares and the Lorenz curve', svg: lorenz(),
    alt: 'Lorenz curve for Country Z. Quintile income shares of 6, 10, 15, 23 and 46 per cent give cumulative points (20, 6), (40, 16), (60, 31), (80, 54) and (100, 100), plotted below the straight line of equality. A larger gap between the curve and the line means more inequality and a higher Gini coefficient.',
    caption: 'Cumulative income shares plotted against cumulative household shares give the Lorenz curve.' },
];
