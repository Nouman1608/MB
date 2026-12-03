// Figures for OxfordAQA International GCSE Geography 9230, Numerical skills (3.3.1.3).
// Lesson numbers: stratified sample of 50 from 1 000 homes in zones of 600, 300 and 100 (30, 15, 5);
// systematic sample of 40 from 1 200 households (every 30th).
import { C, svg, t } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-geography-9230-numerical-skills';
const W = 900;

function sampling() {
  const o = [];
  const zones = [['Zone 1', 600, 30, C.tealLight, C.tealDark], ['Zone 2', 300, 15, C.cream, C.olive], ['Zone 3', 100, 5, '#f3d9c8', C.rust]];
  o.push(t(60, 112, 'Stratified sampling: 1 000 homes, sample of 50', { size: 20, weight: 700 }));
  o.push(t(185, 150, 'Homes in zone', { size: 15, weight: 700, fill: C.muted }));
  o.push(t(520, 150, 'Sample to choose', { size: 15, weight: 700, fill: C.muted }));
  zones.forEach(([name, homes, s, fill, edge], i) => {
    const y = 165 + i * 78;
    o.push(t(60, y + 32, name, { size: 18, weight: 700 }));
    o.push(rect(160, y, homes * 0.45, 46, fill, edge, 3, 6));
    o.push(t(165 + homes * 0.45, y + 30, `${homes}`, { size: 18, weight: 700, fill: edge }));
    o.push(rect(520, y, s * 5, 46, fill, edge, 3, 6));
    o.push(t(527 + s * 5, y + 30, `${s}`, { size: 18, weight: 700, fill: edge }));
    o.push(t(735, y + 24, `${homes} ÷ 1 000 × 50`, { size: 15, fill: C.muted }));
    o.push(t(735, y + 42, `= ${s}`, { size: 15, weight: 700, fill: edge }));
  });
  o.push(t(520, 405, '30 + 15 + 5 = 50', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(t(60, 405, 'Sample from a zone = (zone size ÷ total) × sample size', { size: 16, fill: C.muted }));
  const n = note(60, 440, 780, [
    'Systematic sampling: choose every nth item.',
    ['1 200 households, sample of 40: choose every 1 200 ÷ 40 = 30th household.', { fill: C.tealDark }],
    ['A larger sample is usually more representative, but takes longer.', { fill: C.muted }],
  ]);
  o.push(n.svg);
  return svg(W, 440 + n.height + 40, 'Stratified and systematic sampling', o.join('\n'));
}

export const figures = [
  { name: '01-stratified-sampling', after: '## Sample size and sampling', svg: sampling(),
    alt: 'Bar diagram of stratified sampling: zones of 600, 300 and 100 homes give sample sizes of 30, 15 and 5, totalling 50, with a note on systematic sampling (every 30th of 1 200 households for a sample of 40).',
    caption: 'Stratified and systematic sampling, using the lesson’s own numbers.' },
];
