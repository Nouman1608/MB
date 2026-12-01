// Figures for Cambridge O Level Statistics (4040), Classification and representation in tabular form (2.1).
// Numbers are the lesson's Worked example 3: 200 adults by age group and preferred news source.
import { C, svg, t } from '../style.mjs';
import { rect, note } from '../shapes.mjs';
import { tc } from '../o-level-statistics-helpers.mjs';

export const slug = 'cambridge-o-level-statistics-4040-classification-tabular-form';
const W = 900;

function table() {
  const o = [];
  const cols = ['Television', 'Online', 'Newspaper', 'Total'];
  const rows = [['Under 40', [32, 72, 16, 120]], ['40 and over', [45, 20, 15, 80]], ['Total', [77, 92, 31, 200]]];
  // arithmetic checks
  rows.forEach(([, v]) => { if (v[0] + v[1] + v[2] !== v[3]) throw new Error('row total'); });
  for (let j = 0; j < 4; j++) if (rows[0][1][j] + rows[1][1][j] !== rows[2][1][j]) throw new Error('col total');
  const pct = (a, b) => Math.round((a / b) * 1000) / 10;
  if (pct(32, 120) !== 26.7 || pct(32, 77) !== 41.6 || pct(32, 200) !== 16) throw new Error('pct');
  const x0 = 55, cw = 156, y0 = 130, rh = 62, lw = 170;
  const RC = '#f2e7b8', CC = '#b5d3cf', GC = '#f0c4ae';
  cols.forEach((c, j) => { o.push(rect(x0 + lw + j * cw, y0, cw, rh, '#e7efee', C.ink, 2)); o.push(tc(x0 + lw + j * cw + cw / 2, y0 + 39, c, { size: 19, weight: 700 })); });
  o.push(rect(x0, y0, lw, rh, '#e7efee', C.ink, 2));
  rows.forEach(([name, vals], i) => {
    const y = y0 + (i + 1) * rh;
    o.push(rect(x0, y, lw, rh, '#e7efee', C.ink, 2));
    o.push(t(x0 + 14, y + 39, name, { size: 19, weight: 700 }));
    vals.forEach((v, j) => {
      let fill = '#ffffff';
      if (i === 0 && j === 3) fill = RC;
      if (i === 2 && j === 0) fill = CC;
      if (i === 2 && j === 3) fill = GC;
      if (i === 0 && j === 0) fill = C.mustard;
      o.push(rect(x0 + lw + j * cw, y, cw, rh, fill, C.ink, 2));
      o.push(tc(x0 + lw + j * cw + cw / 2, y + 40, v, { size: 22, weight: i === 2 || j === 3 || (i === 0 && j === 0) ? 700 : 400 }));
    });
  });
  const ly = 430;
  const items = [
    [RC, 'Row total 120 as base', 'Under-40s who prefer TV', '32/120 × 100', '26.7%'],
    [CC, 'Column total 77 as base', 'TV viewers who are under 40', '32/77 × 100', '41.6%'],
    [GC, 'Grand total 200 as base', 'All adults: under-40 TV viewers', '32/200 × 100', '16%'],
  ];
  items.forEach(([fill, head, what, work, ans], i) => {
    const x = 50 + i * 270;
    o.push(rect(x, ly, 250, 190, '#ffffff', C.panelEdge, 2.5, 14));
    o.push(rect(x + 16, ly + 16, 26, 26, fill, C.ink, 2.5));
    o.push(t(x + 52, ly + 37, head, { size: 16, weight: 700 }));
    o.push(t(x + 16, ly + 78, what, { size: 15, fill: C.muted }));
    o.push(t(x + 16, ly + 112, work, { size: 18 }));
    o.push(t(x + 16, ly + 160, ans, { size: 34, weight: 700, fill: C.tealDark }));
  });
  o.push(tc(450, 108, 'Cell of interest: under 40 and television = 32 (highlighted)', { size: 17, weight: 700, fill: C.olive }));
  const n = note(50, 650, 800, [['The group after the word “of” is the base for the percentage.', { weight: 400 }]], { head: false });
  o.push(n.svg);
  return svg(W, 650 + n.height + 36, 'The same cell, three different percentages', o.join('\n'));
}

export const figures = [
  { name: '01-percentage-bases', after: '## Choosing the base for a percentage', svg: table(),
    alt: 'A two-way table of 200 adults by age group and preferred news source. Under 40: television 32, online 72, newspaper 16, total 120. 40 and over: television 45, online 20, newspaper 15, total 80. Column totals 77, 92 and 31, grand total 200. The cell for under 40 and television, 32, is highlighted. Below, three boxes give 32 out of the row total 120 as 26.7 percent, 32 out of the column total 77 as 41.6 percent, and 32 out of the grand total 200 as 16 percent.',
    caption: 'The same cell gives 26.7%, 41.6% or 16%, depending on which total is the base.' },
];
