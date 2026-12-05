import { fig, C, T, card, arrow, TOP } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-use-a-master-slide-t19';
const rows = [
  ['"Every slide"', 'Main master (then check each layout does not hide it)', C.tealLight, C.tealDark],
  ['"Only title slides" or "only slides with the two content layout"', 'That layout master', C.cream, C.olive],
  ['Logo missing from the title slide?', 'That layout probably hides background graphics', C.sand, C.olive],
];
export const figures = [fig({
  name: '01-main-or-layout', after: '## How the master is organised',
  title: 'Main master or layout master?',
  alt: 'Three rules. If the instruction says every slide, use the main master, then check each layout does not hide it. If it says only title slides or only slides with the two content layout, use that layout master. If a logo is missing from the title slide, that layout probably hides background graphics.',
  caption: 'Choosing between the main master and a layout master.',
}, () => {
  let s = '';
  let y = TOP + 6;
  const h = 96;
  rows.forEach(([q, a, f, e]) => {
    s += card(20, y, 400, q, '', { h, size: 17, align: 'center' }).svg;
    s += arrow(426, y + h / 2, 484, y + h / 2, {});
    s += card(490, y, 390, a, '', { h, size: 18, fill: f, edge: e, align: 'center' }).svg;
    y += h + 20;
  });
  return { svg: s, h: y - 20 };
})];
