import { C, svg, panel, t, arrow, path, badge } from '../style.mjs';
import { dash, line, dot, rect, note, axes } from '../shapes.mjs';
const W = 900;
const cpl = (w, size) => Math.floor(w / (size * 0.55));
const wrap = (s, max) => { const out = []; let c = ''; for (const x of s.split(' ')) { if ((c + ' ' + x).trim().length > max) { out.push(c); c = x; } else c = (c + ' ' + x).trim(); } if (c) out.push(c); return out; };
function box(x, y, w, h, title, body = [], o = {}) {
  const { fill = C.tealLight, edge = C.tealDark, size = 16, tsize = 17, tfill = C.ink, anchor = 'start', pad = 12, vmid = false } = o;
  const tx = anchor === 'middle' ? x + w / 2 : x + pad, tw = w - 2 * pad;
  const tls = title ? wrap(title, cpl(tw, tsize)) : [];
  const bls = body.flatMap((b) => wrap(b, cpl(tw, size)));
  const need = pad + tls.length * tsize * 1.3 + (tls.length && bls.length ? 3 : 0) + bls.length * size * 1.3 + pad - 4;
  if (need > h) console.warn('OVERFLOW box', title, need.toFixed(0), '>', h);
  let cy = y + pad + tsize - 2 + (vmid && need < h ? (h - need) / 2 : 0);
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${edge}" stroke-width="2.5"/>`;
  tls.forEach((l) => { s += t(tx, cy, l, { size: tsize, weight: 700, fill: tfill, anchor }); cy += tsize * 1.3; });
  if (tls.length && bls.length) cy += 3;
  bls.forEach((l) => { s += t(tx, cy, l, { size, anchor }); cy += size * 1.3; });
  return s;
}
function nt(x, y, w, lines) {
  const lim = cpl(w - 40, 17);
  lines.forEach((l) => { const s = Array.isArray(l) ? l[0] : l; if (s.length > lim) console.warn('NOTE long', s.length, '>', lim, s); });
  return note(x, y, w, lines);
}
const finish = (title, body, ny, lines, sub) => { const n = nt(60, ny, 780, lines); return svg(W, ny + n.height + 40, title, body + n.svg, sub); };
export const slug = 'ib-dp-psychology-2027-hl-extension-data-analysis-and-interpretation';

function displays() {
  const o = [];
  const d = [
    ['Frequency table', 'Counts of each value or category', 'Most frequent value, gaps, spread'],
    ['Bar graph', 'Comparing categories or group means', 'Axis start (a truncated axis exaggerates differences), error bars'],
    ['Histogram', 'Distribution of one continuous variable in bins', 'Shape, centre, spread, outliers'],
    ['Line graph', 'Change over time or across ordered conditions', 'Trend, turning points, whether lines cross'],
    ['Scatterplot', 'Relationship between two variables', 'Direction, strength, outliers, curved pattern'],
    ['Box and whisker plot', 'Median, quartiles and range', 'Median line, box (middle half), whiskers, outliers'],
  ];
  d.forEach(([a, u, l], i) => o.push(box(40 + (i % 2) * 430, 100 + Math.floor(i / 2) * 140, 390, 128, a, ['Used for: ' + u, 'Look for: ' + l], { size: 15 })));
  return finish('Choosing and reading displays', o.join(''), 535, [
    'Before interpreting, always check:',
    'axes, units, sample size, the scale of the y-axis and what error bars mean.',
    ['A truncated axis can exaggerate a difference.', { fill: C.tealDark }],
  ]);
}

function boxplot() {
  const o = [];
  const X = (v) => 120 + (v - 8) * 32;
  const row = (y, name, min, q1, med, q3, max, col, upper) => {
    o.push(t(40, y + 6, name, { size: 18, weight: 700 }));
    o.push(line(X(min), y, X(q1), y, C.ink, 3));
    o.push(line(X(q3), y, X(upper), y, C.ink, 3));
    o.push(line(X(min), y - 12, X(min), y + 12, C.ink, 3));
    o.push(line(X(upper), y - 12, X(upper), y + 12, C.ink, 3));
    o.push(rect(X(q1), y - 26, X(q3) - X(q1), 52, col, C.ink, 2.5));
    o.push(line(X(med), y - 26, X(med), y + 26, C.ink, 4));
    if (max > upper) o.push(dot(X(max), y, '#ffffff', 8));
  };
  row(200, 'Group A', 14, 16, 17.5, 19, 26, C.tealLight, 19);
  row(320, 'Group B', 10, 13, 14.5, 16, 18, C.cream, 18);
  o.push(dash(X(23.5), 140, X(23.5), 370, C.rust, 2));
  o.push(t(X(23.5), 130, 'outlier fence 23.5 (19 + 1.5 × 3)', { size: 15, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(X(26), 244, '26', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(X(26), 168, 'outlier', { size: 15, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(line(X(8), 390, X(28), 390, C.ink, 3));
  for (let v = 8; v <= 28; v += 2) { o.push(line(X(v), 390, X(v), 398, C.ink, 2)); o.push(t(X(v), 418, String(v), { size: 15, anchor: 'middle' })); }
  o.push(t(X(18), 446, 'Memory score (out of 30)', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(40, 90, 'Five-number summaries from the lesson’s constructed data (10 participants per group)', { size: 16, fill: C.muted, italic: true }));
  o.push(t(40, 482, 'A: 14, 16, 17.5, 19, 26     B: 10, 13, 14.5, 16, 18   (lowest, lower quartile, median, upper quartile, highest)', { size: 14, fill: C.muted }));
  return finish('Box plots of the worked example', o.join(''), 505, [
    'Middle half of A (16 to 19) sits higher than that of B (13 to 16).',
    'Interquartile range is 3 in both groups.',
    ['The score of 26 is flagged as an outlier; the median barely moves without it.', { fill: C.tealDark }],
  ]);
}

function scatter() {
  const o = [];
  const x0 = 110, y0 = 470, pxH = 60, pxS = 10;
  const X = (h) => x0 + h * pxH, Y = (s) => y0 - (s - 50) * pxS;
  o.push(axes(x0, y0, 490, 360, '', 'Well-being score'));
  o.push(t(x0 + 245, y0 + 56, 'Hours of daily social media use', { size: 18, weight: 700, anchor: 'middle' }));
  for (let h = 1; h <= 7; h++) { o.push(line(X(h), y0, X(h), y0 + 8, C.ink, 2)); o.push(t(X(h), y0 + 26, String(h), { size: 15, anchor: 'middle' })); }
  for (let s = 50; s <= 80; s += 10) { o.push(line(x0 - 8, Y(s), x0, Y(s), C.ink, 2)); o.push(t(x0 - 14, Y(s) + 5, String(s), { size: 15, anchor: 'end' })); }
  const pts = [[1, 78], [2, 75], [2, 72], [3, 70], [4, 65], [5, 60], [6, 58], [7, 52]];
  const mx = 3.75, my = 66.25, sl = -133.5 / 31.5;
  o.push(line(X(0.7), Y(my + sl * (0.7 - mx)), X(7.4), Y(my + sl * (7.4 - mx)), C.rust, 2.5));
  pts.forEach(([h, s]) => o.push(dot(X(h), Y(s), C.mustard, 8)));
  o.push(box(620, 110, 240, 114, 'r = −0.99', ['A very strong negative relationship in 8 students'], { fill: C.cream, edge: C.olive }));
  o.push(box(620, 236, 240, 124, 'Rough guide to size', ['Below 0.3: weak', '0.3 to 0.6: moderate', 'Above 0.6: strong'], { fill: '#fff', edge: C.tealDark }));
  o.push(box(620, 376, 240, 110, 'Squaring r', ['r = 0.30 gives 0.09, so 9 per cent shared variation'], { fill: '#fff', edge: C.tealDark }));
  return finish('Correlation: the social media worked example', o.join(''), 560, [
    'The lesson’s constructed data: 8 students, mean hours 3.75, mean score 66.25.',
    'A strong r says nothing about cause: direction could run either way,',
    ['or a third variable may affect both. Check the scatterplot for outliers and curves.', { fill: C.tealDark }],
  ]);
}

function thematic() {
  const o = [];
  const s = [
    ['1. Familiarisation', 'Read and reread the data; note first impressions.'],
    ['2. Coding', 'Label parts of the text related to the research aim.'],
    ['3. Searching for themes', 'Group related codes into candidate themes.'],
    ['4. Reviewing themes', 'Check against coded extracts and the whole data set; merge, split or drop.'],
    ['5. Defining and naming', 'State what each theme is about and why it matters for the aim.'],
    ['6. Reporting', 'Write the analysis with extracts as evidence.'],
  ];
  s.forEach(([a, c], i) => {
    const x = 40 + (i % 3) * 280, y = 110 + Math.floor(i / 3) * 170;
    o.push(box(x, y, 240, 130, a, [c], { fill: i === 5 ? C.cream : C.tealLight, edge: i === 5 ? C.olive : C.tealDark, size: 15 }));
    if (i % 3 < 2) o.push(arrow(x + 242, y + 65, x + 278, y + 65, { color: C.tealDark, marker: 'ahT' }));
  });
  o.push(line(160, 240, 160, 258, C.tealDark, 3.5));
  o.push(path('M 720 240 V 258 H 160', { stroke: C.tealDark, w: 3.5 }));
  o.push(arrow(160, 258, 160, 276, { color: C.tealDark, marker: 'ahT' }));
  return finish('Thematic analysis: from text to themes', o.join(''), 460, [
    'Credibility: reflexivity, triangulation, a second coder, checking with participants.',
    'Also keep an audit trail.',
    ['Transferability depends on a detailed description of the context.', { fill: C.tealDark }],
  ]);
}

export const figures = [
  { name: '01-choosing-displays', after: '## Choosing and reading displays', svg: displays(),
    alt: 'Six cards describe data displays: frequency table, bar graph, histogram, line graph, scatterplot, and box and whisker plot, each with what it is used for and what to look for.',
    caption: 'What each display is used for and what to look for.' },
  { name: '02-box-plots', after: '### Box plot from the same data', svg: boxplot(),
    alt: 'Horizontal box plots for Group A and Group B from the worked example. Group A runs from 14 to 19 with median 17.5 and an outlier at 26 beyond the fence of 23.5. Group B runs from 10 to 18 with median 14.5. Both have an interquartile range of 3.',
    caption: 'Box plots for the worked example: Group A has an outlier at 26.' },
  { name: '03-correlation-scatter', after: '## Correlation', svg: scatter(),
    alt: 'Scatterplot of eight students: hours of daily social media use against well-being score, showing a strong downward pattern with r = -0.99. A guide to the size of r and the meaning of r squared is shown beside it.',
    caption: 'A strong negative correlation in a small sample says nothing about cause.' },
  { name: '04-thematic-analysis', after: '## Thematic analysis', svg: thematic(),
    alt: 'Six numbered boxes show the stages of thematic analysis: familiarisation, coding, searching for themes, reviewing themes, defining and naming themes, and reporting.',
    caption: 'The six stages of thematic analysis.' },
];
