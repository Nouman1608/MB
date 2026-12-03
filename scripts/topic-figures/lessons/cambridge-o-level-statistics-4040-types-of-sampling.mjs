// Figures for Cambridge O Level Statistics (4040), Types of sampling (1.2).
// Numbers are the lesson's Worked example 3: 312 science, 205 arts and 143 business students; sample of 50.
import { C, svg, t } from '../style.mjs';
import { rect, note } from '../shapes.mjs';
import { tc, fx } from '../o-level-statistics-helpers.mjs';

export const slug = 'cambridge-o-level-statistics-4040-types-of-sampling';
const W = 900;
const names = ['Science', 'Arts', 'Business'];
const size = [312, 205, 143];
const N = size.reduce((a, b) => a + b, 0);
const exact = size.map((s) => (s / N) * 50);
const rounded = exact.map(Math.round);
if (N !== 660 || exact.map((v) => fx(v, 2)).join() !== '23.64,15.53,10.83' || rounded.join() !== '24,16,11') throw new Error('strata');
const final = [24, 15, 11];
if (final.reduce((a, b) => a + b, 0) !== 50) throw new Error('final');

function strata() {
  const o = [];
  const cols = [C.teal, C.sand, '#f0c4ae'];
  const x0 = 60, w = 780;
  const bar = (y, vals, tot, label) => {
    o.push(t(x0, y - 12, label, { size: 17, weight: 700 }));
    let x = x0;
    vals.forEach((v, i) => {
      const bw = (v / tot) * w;
      o.push(rect(x, y, bw, 50, cols[i], C.ink, 2.5));
      o.push(tc(x + bw / 2, y + 32, names[i] + ' ' + v, { size: 16, weight: 700 }));
      x += bw;
    });
  };
  bar(150, size, N, 'Population: 660 students');
  bar(250, final, 50, 'Stratified sample: 50 students (same proportions)');
  // calculation table
  const ty = 350, cw = [150, 150, 180, 150, 150];
  const heads = ['Stratum', 'Size', 'Size/660 × 50', 'Rounded', 'Used'];
  let x = 60;
  heads.forEach((h, j) => { o.push(rect(x, ty, cw[j], 40, '#e7efee', C.ink, 2)); o.push(tc(x + cw[j] / 2, ty + 27, h, { size: 16, weight: 700 })); x += cw[j]; });
  names.forEach((nm, i) => {
    const y = ty + 40 + i * 40;
    const row = [nm, size[i], fx(exact[i], 2), rounded[i], final[i]];
    let xx = 60;
    row.forEach((v, j) => {
      const flag = i === 1 && (j === 3 || j === 4);
      o.push(rect(xx, y, cw[j], 40, flag ? (j === 3 ? '#f7e1d6' : '#dce9e7') : '#ffffff', C.ink, 2));
      o.push(tc(xx + cw[j] / 2, y + 27, v, { size: 17, weight: flag ? 700 : 400 }));
      xx += cw[j];
    });
  });
  const y = ty + 160; let xx = 60;
  ['Total', 660, '50', 51, 50].forEach((v, j) => {
    o.push(rect(xx, y, cw[j], 40, '#e7efee', C.ink, 2));
    o.push(tc(xx + cw[j] / 2, y + 27, v, { size: 17, weight: 700, fill: j === 3 ? C.rust : C.ink }));
    xx += cw[j];
  });
  const n = note(60, 580, 780, [
    'Rounding gives 51, one too many. Arts was rounded up the most (15.53 to 16), so reduce it to 15.',
    ['Within each stratum the students are then chosen at random.', { fill: C.tealDark }],
  ], { head: false });
  o.push(n.svg);
  return svg(W, 580 + n.height + 36, 'Stratified sampling: numbers from each stratum', o.join('\n'));
}

export const figures = [
  { name: '01-stratified-numbers', after: '## Stratified sampling', svg: strata(),
    alt: 'Two bars and a table for a stratified sample of 50 from a college of 660 students: 312 science, 205 arts and 143 business. The calculation size over 660 times 50 gives 23.64, 15.53 and 10.83, which round to 24, 16 and 11, a total of 51. Reducing arts, which was rounded up the most, gives a final sample of 24 science, 15 arts and 11 business, a total of 50.',
    caption: 'Each stratum is sampled in proportion to its size: 23.64, 15.53 and 10.83 round to 24, 16, 11 (51), so arts is reduced to give 24, 15, 11 (50).' },
];
