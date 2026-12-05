// Figures for OCR A Level Business H431, Organisation: span of control and delayering (Hartwell Insurance).
import { C, svg, t, rect, fin } from './_ocr-bus-1-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-organisation';

function spans() {
  const o = [];
  const rh = 46, gap = 8, bw = 340;
  const col = (x, title, levels, totalTxt) => {
    o.push(t(x + bw / 2, 106, title, { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
    const bottom = 118 + 5 * (rh + gap);
    // levels listed top to bottom; align to the bottom so staff sit on the same line
    const all = [...levels, ['240 front-line staff', false]];
    const top = bottom - all.length * (rh + gap);
    all.forEach(([lab, mgr], i) => {
      const y = top + i * (rh + gap);
      o.push(rect(x, y, bw, rh, mgr ? C.tealLight : C.cream, mgr ? C.tealDark : C.olive, 2.5, 10));
      o.push(t(x + bw / 2, y + 30, lab, { size: 18, weight: 700, anchor: 'middle' }));
    });
    o.push(t(x + bw / 2, bottom + 22, totalTxt, { size: 19, weight: 700, anchor: 'middle', fill: C.rust }));
  };
  col(50, 'Span of control 6', [['1 manager', true], ['2 managers', true], ['7 managers', true], ['40 managers', true]], '50 managers, 4 layers');
  col(510, 'Span of control 10', [['1 manager', true], ['3 managers', true], ['24 managers', true]], '28 managers, 3 layers');
  o.push(t(450, 118 + 5 * (rh + gap) + 62, 'Teal = managers, cream = front-line staff', { size: 15, anchor: 'middle', fill: C.muted }));
  return fin('Hartwell Insurance: widening the span of control', o, 118 + 5 * (rh + gap) + 90, [
    'Round up at each level: every level needs a whole number of managers.',
    'Posts removed: 50 − 28 = 22; at £45,000 each this saves £990,000 a year.',
    'Redundancy at £25,000 each is £550,000: 550,000 ÷ 990,000 = 0.56 years to recover.',
  ]);
}

export const figures = [
  { name: '01-span-layers', after: '### Worked example 1: span of control and delayering', svg: spans(),
    alt: 'Two stacks of management layers above 240 front-line staff at Hartwell Insurance. With a span of control of 6 there are 40, then 7, then 2, then 1 managers: 50 managers in 4 layers. With a span of 10 there are 24, then 3, then 1 managers: 28 managers in 3 layers. 22 posts are removed, saving £990,000 a year at £45,000 each; redundancy at £25,000 each costs £550,000, recovered in 0.56 years.',
    caption: 'Hartwell Insurance: a wider span of control removes a layer and 22 management posts (invented figures).' },
];
