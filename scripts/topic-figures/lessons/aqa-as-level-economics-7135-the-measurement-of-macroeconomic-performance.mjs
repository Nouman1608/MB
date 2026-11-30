// Figures for AQA AS Economics 7135, 3.2.1 The measurement of macroeconomic performance.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

const W = 900;
const tx = (x, y, s, col = C.ink, size = 16, anchor = 'start', weight = 700) => t(x, y, s, { size, weight, fill: col, anchor });
const finish = (title, y, o, ls, sub) => {
  const n = note(50, y, 800, ls);
  o.push(n.svg);
  return svg(W, Math.ceil(y + n.height + 40), title, o.join('\n'), sub);
};
export const slug = 'aqa-as-level-economics-7135-the-measurement-of-macroeconomic-performance';
const TEAL = { fill: C.tealDark };
const box = (x, y, w, h, lines, fill, edge = C.panelEdge, size = 16, boldFirst = true) => {
  const lh = size + 5, y0 = y + h / 2 - ((lines.length - 1) * lh) / 2 + size / 3;
  return rect(x, y, w, h, fill, edge, 2.5, 12) + lines.map((s, i) => tx(x + w / 2, y0 + i * lh, s, C.ink, size, 'middle', boldFirst && i === 0 ? 700 : 400)).join('');
};

// ---------- 1. Percentage points versus percentage change ----------
function points() {
  const o = [];
  const base = 400, k = 55;
  o.push(`<line x1="60" y1="${base}" x2="480" y2="${base}" stroke="${C.ink}" stroke-width="3"/>`);
  [[110, 4, C.rust, 'Before: 4%'], [320, 3, C.tealDark, 'After: 3%']].forEach(([x, v, fill, lab]) => {
    o.push(rect(x, base - v * k, 130, v * k, fill, C.ink, 2.5, 0));
    o.push(tx(x + 65, base - v * k - 12, lab, C.ink, 19, 'middle'));
  });
  o.push(tx(270, base + 30, 'Inflation rate', C.muted, 16, 'middle', 400));
  o.push(box(520, 140, 330, 100, ['A fall of 1 percentage point', 'that is a fall of 25% in the', 'inflation rate'], C.cream, C.mustard, 17, true));
  o.push(box(520, 270, 330, 100, ['Prices are still rising,', 'only more slowly'], C.tealLight, C.teal, 17, true));
  return finish('Inflation falls from 4% to 3%', 450, o, [
    'Writing “prices fell” here is one of the most common errors in Paper 2 data answers.',
    'Falling inflation does not mean falling prices.',
    ['A fall in the growth rate (3% to 1%) is still growth.', TEAL],
  ]);
}

// ---------- 2. Weighted price index ----------
function weighted() {
  const o = [];
  const rows = [['Food', 25, 108], ['Housing', 35, 104], ['Transport', 15, 95], ['Recreation', 25, 102]];
  o.push(tx(190, 122, 'Weight (share of spending)', C.ink, 16, 'middle'));
  o.push(tx(640, 122, 'Price index (last year = 100)', C.ink, 16, 'middle'));
  const cx = 640;
  o.push(line(cx, 138, cx, 400, C.ink, 2.5));
  o.push(tx(cx, 418, '100', C.muted, 15, 'middle', 400));
  rows.forEach(([n, w, ix], i) => {
    const y = 150 + i * 62;
    o.push(tx(40, y + 30, n, C.ink, 17));
    o.push(rect(150, y + 8, w * 5, 34, C.teal, C.ink, 2.5, 0));
    o.push(tx(150 + w * 5 + 8, y + 32, String(w), C.ink, 16, 'start', 700));
    const d = (ix - 100) * 12;
    o.push(rect(d >= 0 ? cx : cx + d, y + 8, Math.abs(d), 34, ix >= 100 ? C.tealDark : C.rust, C.ink, 2.5, 0));
    o.push(tx(d >= 0 ? cx + d + 8 : cx + d - 8, y + 32, String(ix), C.ink, 16, 'start', 700).replace('text-anchor="start"', `text-anchor="${d >= 0 ? 'start' : 'end'}"`));
  });
  return finish('A weighted price index for Country R', 450, o, [
    'Weighted index = 10,315 ÷ 100 = 103.15, so average prices are up 3.15%.',
    'The unweighted average of 108, 104, 95 and 102 is only 102.25.',
    ['Housing, the largest weight, rose 4%; transport, which fell, has the smallest weight.', TEAL],
  ]);
}

// ---------- 3. Index numbers over time ----------
function indexFig() {
  const o = [];
  const base = 410, k = 2.4, off = 80; // bars start at index 80
  o.push(`<line x1="60" y1="${base}" x2="840" y2="${base}" stroke="${C.ink}" stroke-width="3"/>`);
  const data = [['2020', 100, C.tealLight], ['2022', 108, C.teal], ['2023', 115, C.tealDark], ['2024', 121, C.mustard]];
  data.forEach(([yr, v, fill], i) => {
    const x = 90 + i * 150, h = (v - off) * k;
    o.push(rect(x, base - h, 100, h, fill, C.ink, 2.5, 0));
    o.push(tx(x + 50, base - h - 10, String(v), C.ink, 20, 'middle'));
    o.push(tx(x + 50, base + 28, yr + (i === 0 ? ' (base)' : ''), C.ink, 16, 'middle'));
  });
  o.push(tx(60, 122, 'Price index, base year 2020 = 100 (vertical axis starts at 80)', C.muted, 15, 'start', 400));
  o.push(box(700, 130, 170, 112, ['2023 to 2024', '+6 points = 6 ÷ 115', '= 5.2%, not 6%'], C.cream, C.mustard, 15, true));
  o.push(box(700, 262, 170, 112, ['Rebased: 2022 = 100', '2024 = 121 ÷ 108 × 100', '= 112.0'], C.tealLight, C.teal, 15, true));
  return finish('Index numbers: reading changes between years', 460, o, [
    'Index = (value in given year ÷ value in base year) × 100.',
    'Only a change measured from the base year equals the change in index points.',
    ['Rebasing changes the reference point, not the percentage changes between years.', TEAL],
  ]);
}

// ---------- 4. Nominal to real ----------
function real() {
  const o = [];
  const row = (y, left, mid, right, note2) => {
    o.push(box(30, y, 250, 80, left, '#ffffff', C.panelEdge, 16, true));
    o.push(arrow(284, y + 40, 336, y + 40, { color: C.tealDark, marker: 'ahT', w: 3 }));
    o.push(box(340, y, 250, 80, mid, C.cream, C.mustard, 16, true));
    o.push(arrow(594, y + 40, 646, y + 40, { color: C.tealDark, marker: 'ahT', w: 3 }));
    o.push(box(650, y, 220, 80, right, C.tealLight, C.teal, 16, true));
  };
  row(110, ['Nominal GDP', '2,000 bn to 2,180 bn'], ['Nominal growth', '(2,180 − 2,000) ÷ 2,000'], ['+9.0%', 'the rest was inflation']);
  row(220, ['GDP price index', '100 to 105'], ['Real GDP this year', '2,180 ÷ 1.05 = 2,076.2 bn'], ['Real growth', '+3.8%']);
  row(330, ['Population', '50.0 to 50.5 million'], ['Real GDP per capita', '40,000 to 41,113'], ['Rise of only', '+2.8%']);
  return finish('From nominal GDP to real GDP per capita', 440, o, [
    'Real GDP is nominal GDP adjusted for inflation, at last year’s prices.',
    'A data question that gives population figures expects the per capita adjustment.',
    ['Real growth = (2,076.2 − 2,000) ÷ 2,000 = 3.8%.', TEAL],
  ], 'Country R, invented figures');
}

export const figures = [
  { name: '01-percentage-points', after: '## 3.2.1.2 Reading the indicators', svg: points(),
    alt: 'Two bars showing an inflation rate falling from 4 percent to 3 percent. This is a fall of 1 percentage point, which is a fall of 25 percent in the inflation rate. Prices are still rising, only more slowly.',
    caption: 'Inflation falling from 4% to 3% is a 1 percentage point fall, but prices still rise.' },
  { name: '02-weighted-index', after: '### Worked example 1: a weighted price index', svg: weighted(),
    alt: 'Bar chart for a simplified basket in Country R. Weights: food 25, housing 35, transport 15, recreation 25. Price indices with last year equal to 100: food 108, housing 104, transport 95, recreation 102. The weighted index is 103.15, higher than the unweighted average of 102.25.',
    caption: 'Weights make housing count most, so the weighted index (103.15) exceeds the unweighted one (102.25).' },
  { name: '03-index-numbers-over-time', after: '### Worked example 3: rebasing', svg: indexFig(),
    alt: 'Bar chart of a price index with base year 2020 equal to 100: 108 in 2022, 115 in 2023 and 121 in 2024. The change from 115 to 121 is 6 index points but 5.2 percent, not 6 percent. Rebased so that 2022 equals 100, 2024 becomes 112.0.',
    caption: 'From 115 to 121 is a rise of 5.2%, not 6%; rebasing changes the reference point only.' },
  { name: '04-nominal-to-real', after: '### Worked example 4: from nominal to real', svg: real(),
    alt: 'Three chains for Country R. Nominal GDP rises from 2,000 billion to 2,180 billion, nominal growth of 9.0 percent. With the GDP price index rising from 100 to 105, real GDP is 2,076.2 billion, real growth of 3.8 percent. With population rising from 50.0 to 50.5 million, real GDP per capita rises from 40,000 to 41,113, a rise of 2.8 percent.',
    caption: 'Nominal growth of 9.0% becomes real growth of 3.8% and real per capita growth of 2.8%.' },
];
