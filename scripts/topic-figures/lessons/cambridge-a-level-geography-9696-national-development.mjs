// Figure for Cambridge A Level Geography 9696, 14.1 National development: why the HDI uses a geometric mean.
// Data are the fictional index values printed in both the study guide and the notes.
import { C, svg, tx, rect, line, dash, card } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-national-development';
const W = 900;

function hdi() {
  const o = [];
  const base = 400, H = 260; // value 1.0 -> 260 px
  const yv = (v) => base - v * H;
  // y axis
  o.push(line(80, base, 80, base - H - 10, C.ink, 3), line(80, base, 840, base, C.ink, 3));
  [0, 0.5, 1.0].forEach((v) => {
    o.push(tx(70, yv(v) + 5, v.toFixed(1), { size: 14, anchor: 'end', fill: C.muted }));
    if (v > 0) o.push(dash(80, yv(v), 840, yv(v), '#c9d6d4', 1.5));
  });
  o.push(tx(40, 128, 'Index (0 to 1)', { size: 14, fill: C.muted }));
  const cols = [['Health', C.tealDark], ['Education', C.rust], ['Income', C.blue]];
  const sets = [
    { x: 105, vals: [0.8, 0.6, 0.7], name: 'First set (fictional values)' },
    { x: 505, vals: [0.9, 0.4, 0.8], name: 'Second set (fictional values)' },
  ];
  sets.forEach((s) => {
    s.vals.forEach((v, i) => {
      const x = s.x + i * 80;
      o.push(rect(x, yv(v), 56, v * H, cols[i][1], C.ink, 2, 0));
      o.push(tx(x + 28, yv(v) - 8, v.toFixed(2), { size: 16, weight: 700, anchor: 'middle' }));
      o.push(tx(x + 28, base + 22, cols[i][0], { size: 13, anchor: 'middle' }));
    });
    o.push(tx(s.x + 108, base + 52, s.name, { size: 16, weight: 700, anchor: 'middle' }));
  });
  // layout of results
  const r1 = card(40, 480, 400, 'HDI = geometric mean', [['Cube root of (0.80 × 0.60 × 0.70) = cube root of 0.336 = 0.695', { size: 16 }], ['Arithmetic mean = 0.700', { size: 16, fill: C.muted }]], { fill: C.tealLight, edge: C.tealDark, tfill: C.tealDark, h: 124 });
  const r2 = card(460, 480, 400, 'HDI = geometric mean', [['Cube root of (0.90 × 0.40 × 0.80) = cube root of 0.288 = 0.660', { size: 16 }], ['Arithmetic mean = 0.700', { size: 16, fill: C.muted }]], { fill: '#f3d9c8', edge: C.rust, tfill: C.rust, h: 124 });
  o.push(r1.svg, r2.svg);
  o.push(tx(450, 640, 'Same arithmetic mean, but the uneven set scores lower: the geometric mean penalises uneven development.', { size: 16, anchor: 'middle', weight: 700 }));
  return svg(W, 668, 'HDI: why the geometric mean matters', o.join('\n'));
}

export const figures = [
  { name: '01-hdi-geometric-mean', after: '### The Human Development Index (HDI)', svg: hdi(),
    alt: 'Bar chart of two fictional sets of health, education and income indices. First set: 0.80, 0.60 and 0.70, giving an HDI of 0.695. Second set: 0.90, 0.40 and 0.80, giving an HDI of 0.660. Both have an arithmetic mean of 0.700, but the uneven second set scores lower on the geometric mean.',
    caption: 'Fictional HDI worked example: both sets have an arithmetic mean of 0.700, but the geometric mean gives 0.695 and 0.660.' },
];
