// Figures for Cambridge O Level Statistics (4040), General ideas of sampling (1.1).
// Data are the lesson's Worked example 1: a school of 600 pupils and a sample of 60 by year group.
import { C, svg, t } from '../style.mjs';
import { rect, note } from '../shapes.mjs';
import { tc, fx } from '../o-level-statistics-helpers.mjs';

export const slug = 'cambridge-o-level-statistics-4040-general-ideas-of-sampling';
const W = 900;
const pop = [240, 210, 150], sam = [35, 15, 10], rep = [24, 21, 15];
const popP = pop.map((v) => (v / 600) * 100), samP = sam.map((v) => (v / 60) * 100);
if (popP.join() !== '40,35,25' || samP.map((v) => fx(v, 1)).join() !== '58.3,25,16.7') throw new Error('pct');
if (rep.map((v) => (v / 60) * 100).join() !== '40,35,25') throw new Error('rep');

function bars() {
  const o = [];
  const x0 = 240, w = 560;
  const cols = [C.teal, C.sand, '#f0c4ae'];
  const names = ['Year 9', 'Year 10', 'Year 11'];
  const rows = [
    ['Population (600)', pop, popP, 600],
    ['Sample taken (60)', sam, samP, 60],
    ['Representative (60)', rep, rep.map((v) => (v / 60) * 100), 60],
  ];
  rows.forEach(([label, counts, pcts, n], i) => {
    const y = 150 + i * 120;
    o.push(t(50, y + 30, label, { size: 17, weight: 700 }));
    let x = x0;
    counts.forEach((c, j) => {
      const bw = (pcts[j] / 100) * w;
      o.push(rect(x, y, bw, 50, cols[j], C.ink, 2.5));
      o.push(tc(x + bw / 2, y + 33, c + ' (' + fx(pcts[j], 1) + '%)', { size: 15, weight: 700 }));
      x += bw;
    });
  });
  names.forEach((nm, j) => {
    o.push(rect(250 + j * 150, 110, 22, 22, cols[j], C.ink, 2));
    o.push(t(280 + j * 150, 128, nm, { size: 16, weight: 700 }));
  });
  o.push(tc(x0 + w / 2, 520, 'Year 9 is over-represented in the sample (58.3% against 40%).', { size: 18, weight: 700, fill: C.rust }));
  const n = note(50, 545, 800, [
    'Compare percentages in the sample with percentages in the population.',
    ['A sample of 60 that matched the school would hold about 24, 21 and 15 pupils.', { fill: C.tealDark }],
  ], { head: false });
  o.push(n.svg);
  return svg(W, 545 + n.height + 36, 'Is the sample representative of year groups?', o.join('\n'));
}

export const figures = [
  { name: '01-representative-sample', after: '### Worked example 1: checking representativeness', svg: bars(),
    alt: 'Three horizontal bars split by year group. The school population of 600 is 240 in Year 9 (40 percent), 210 in Year 10 (35 percent) and 150 in Year 11 (25 percent). The sample of 60 has 35 in Year 9 (58.3 percent), 15 in Year 10 (25 percent) and 10 in Year 11 (16.7 percent). A representative sample of 60 would have 24, 21 and 15.',
    caption: 'The sample over-represents Year 9 (58.3% against 40%); a representative sample would match the population percentages.' },
];
