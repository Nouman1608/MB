// Figure for OCR A Level Business H431, Workforce planning: Marsden Contact Centre demand, supply and gap.
import { C, t, rect, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-workforce-planning';

// Printed inputs; results recomputed and checked.
const demand = 1200000 / 8000, staff = 138, leavers = Math.round(0.15 * staff), supply = staff - leavers, gap = demand - supply;
const external = gap - 4, hire = external * 2800;
if (demand !== 150 || leavers !== 21 || supply !== 117 || gap !== 33 || external !== 29 || hire !== 81200) throw new Error('arithmetic check failed');

function plan() {
  const o = [];
  const x0 = 210, k = 4, h = 52;
  const bar = (y, from, to, fill, label, tc = '#ffffff') => {
    o.push(rect(x0 + from * k, y, (to - from) * k, h, fill, fill === C.rock ? C.rockDark : fill, 2, 6));
    o.push(t(x0 + ((from + to) / 2) * k, y + h / 2 + 6, label, { size: 17, weight: 700, anchor: 'middle', fill: tc }));
  };
  const lab = (y, s) => o.push(t(x0 - 12, y + h / 2 + 6, s, { size: 17, weight: 700, anchor: 'end', fill: C.tealDark }));
  lab(110, 'Demand');
  bar(110, 0, demand, C.tealDark, '150 = 1,200,000 ÷ 8,000');
  lab(190, 'Current staff');
  bar(190, 0, supply, C.blue, '117 stay');
  bar(190, supply, staff, C.rock, '21 leave', C.ink);
  lab(270, 'Supply and gap');
  bar(270, 0, supply, C.blue, 'Supply 117');
  bar(270, supply, demand, C.rust, 'Gap 33');
  const y = 270 + h + 34;
  return fin('Marsden Contact Centre: demand, supply and gap', o, y, [
    'Leavers: 15% × 138 = 20.7, about 21, so supply = 138 − 21 = 117.',
    'Gap = demand − supply = 150 − 117 = 33.',
    'Four internal moves leave 29 external hires: 29 × £2,800 = £81,200.',
  ]);
}

export const figures = [
  { name: '01-demand-supply', after: '### Worked example 1: a workforce plan', svg: plan(),
    alt: 'Bar chart for Marsden Contact Centre. Demand is 150, from 1,200,000 divided by 8,000. Current staff are 138, of whom 21 are expected to leave, leaving a supply of 117. The gap between demand and supply is 33. Four internal moves leave 29 external hires at 2,800 pounds each, which costs 81,200 pounds.',
    caption: 'Marsden Contact Centre: demand 150, supply 117, gap 33.' },
];
