// OCR GCSE Maths J560 12.02 Interpreting and representing data: which chart for which data.
import { C, t, ln, pline, circ, sector, make, box } from '../ocr-gcse-maths-j560-helpers.mjs';
import { arrow } from '../style.mjs';
export const slug = 'ocr-gcse-mathematics-j560-interpreting-and-representing-data';
const o = [];
const rows = [
  ['Categorical', 'Bar chart (gaps between bars),', 'pie chart or pictogram', 'bars+pie'],
  ['Ungrouped discrete', 'Vertical line chart,', 'or bar chart', 'vlines'],
  ['Over time', 'Line graph, with time on', 'the horizontal axis', 'line'],
  ['Grouped continuous|(Higher tier only)', 'Histogram, or a cumulative', 'frequency graph', 'hist'],
];
function icon(kind, x, y) {
  const g = [];
  if (kind === 'bars+pie') {
    [[0, 40], [28, 62], [56, 28]].forEach(([dx, h]) => g.push(`<rect x="${x + dx}" y="${y + 70 - h}" width="22" height="${h}" fill="${C.teal}" stroke="${C.ink}" stroke-width="2.5"/>`));
    g.push(sector(x + 110, y + 38, 28, 0, 130, C.mustard, C.ink, 2.5), sector(x + 110, y + 38, 28, 130, 360, C.tealLight, C.ink, 2.5));
  }
  if (kind === 'vlines') { [[0, 30], [30, 55], [60, 20], [90, 42]].forEach(([dx, h]) => g.push(ln(x + 10 + dx, y + 70, x + 10 + dx, y + 70 - h, C.ink, 4), circ(x + 10 + dx, y + 70 - h, 5, C.mustard, C.ink, 2))); }
  if (kind === 'line') g.push(pline([[x, y + 55], [x + 30, y + 30], [x + 60, y + 48], [x + 90, y + 15], [x + 120, y + 35]], C.tealDark, 4));
  if (kind === 'hist') [[0, 25], [24, 48], [48, 66], [72, 40], [96, 18]].forEach(([dx, h]) => g.push(`<rect x="${x + dx}" y="${y + 70 - h}" width="24" height="${h}" fill="${C.teal}" stroke="${C.ink}" stroke-width="2.5"/>`));
  return g.join('');
}
rows.forEach(([a, b1, b2, ic], i) => {
  const y = 130 + i * 112;
  o.push(box(30, y, 270, 96, a.split('|').map((s, k) => [s, k ? { size: 17, weight: 400, fill: C.muted } : { weight: 700 }]), { size: 21, fill: '#eef3f2' }));
  o.push(arrow(306, y + 48, 350, y + 48, { w: 4 }));
  o.push(box(355, y, 515, 96, [], { fill: '#ffffff' }));
  o.push(t(380, y + 42, b1, { size: 21, weight: 700 }), t(380, y + 72, b2, { size: 21, weight: 700 }));
  o.push(icon(ic, 715, y + 10));
});
export const figures = [{
  name: '01-which-chart', after: '## Matching the chart to the data',
  svg: make('chart', 590, 'Which chart?', o, 'Match the chart to the type of data'),
  alt: 'Four rows matching data to charts: categorical data uses a bar chart with gaps, a pie chart or a pictogram; ungrouped discrete data uses a vertical line chart or a bar chart; data over time uses a line graph with time on the horizontal axis; grouped continuous data, Higher tier, uses a histogram or a cumulative frequency graph.',
  caption: 'Choose the chart from the type of data: categorical, discrete, over time, or grouped continuous (Higher tier).',
}];
