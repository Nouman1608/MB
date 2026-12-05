// Figure for OCR A Level Business H431: lean production (Greaves Joinery savings against cost).
import { C, svg, t, rect, lines, eq } from './_ocr-bus-12-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-lean-production';

const scrap = (0.06 - 0.03) * 20000 * 12, stock = (90000 - 55000) * 0.2, time = 3 * 20000 / 60 * 15;
eq(scrap, 7200, 'scrap'); eq(stock, 7000, 'stock'); eq(3 * 20000, 60000, 'minutes'); eq(time, 15000, 'time');
eq(scrap + stock + time, 29200, 'total'); eq(Math.round(35000 / 29200 * 10) / 10, 1.2, 'payback'); eq(Math.round(35000 / 29200 * 12), 14, 'months');

function fig() {
  const o = [], k = 600 / 35000, x0 = 190;
  const seg = (x, y, v, name, fill, edge) => {
    const w = v * k;
    o.push(rect(x, y, w, 76, fill, edge, 3, 0));
    o.push(t(x + w / 2, y + 33, name, { size: 16, weight: 700, anchor: 'middle' }), t(x + w / 2, y + 58, '£' + v.toLocaleString('en-GB'), { size: 16, anchor: 'middle' }));
    return x + w;
  };
  o.push(t(x0 - 14, 175, 'Savings', { size: 18, weight: 700, anchor: 'end' }), t(x0 - 14, 197, 'each year', { size: 15, anchor: 'end', fill: C.muted }));
  let x = x0;
  x = seg(x, 140, 7200, 'Less scrap', C.teal, C.tealDark);
  x = seg(x, 140, 7000, 'Lower stock', C.tealLight, C.tealDark);
  x = seg(x, 140, 15000, 'Time saved', C.teal, C.tealDark);
  o.push(t(x + 12, 175, '£29,200', { size: 20, weight: 700 }));
  o.push(t(x0 - 14, 285, 'Cost', { size: 18, weight: 700, anchor: 'end' }), t(x0 - 14, 307, 'one-off', { size: 15, anchor: 'end', fill: C.muted }));
  o.push(rect(x0, 250, 35000 * k, 76, '#f3d9c8', C.rust, 3, 0));
  o.push(t(x0 + 35000 * k / 2, 295, '£35,000', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(lines(60, 392, [
    'Scrap: (6% − 3%) × 20,000 units = 600 units × £12 = £7,200',
    'Stock: (£90,000 − £55,000) × 20% = £7,000',
    'Time: 3 minutes saved × 20,000 = 60,000 minutes = 1,000 hours × £15 = £15,000',
  ], { size: 16, lh: 28 }));
  o.push(rect(60, 490, 780, 56, C.cream, C.olive, 3, 12));
  o.push(t(450, 526, 'Payback = £35,000 ÷ £29,200 = 1.2 years (about 14 months)', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(t(450, 576, 'Greaves Joinery (invented): 20,000 units a year; material costs £12 a unit.', { size: 15, anchor: 'middle', fill: C.muted }));
  return svg(900, 600, 'Costing a lean change', o.join(''));
}

export const figures = [
  { name: '01-greaves', after: '## Worked example: costing a lean change', svg: fig(),
    alt: 'Savings against cost for Greaves Joinery. Yearly savings of 7,200 pounds from less scrap, 7,000 pounds from lower stock and 15,000 pounds from time saved add to 29,200 pounds, shown against a one-off cost of 35,000 pounds. Payback is 35,000 divided by 29,200, which is 1.2 years or about 14 months.',
    caption: 'Greaves Joinery: three yearly savings total £29,200 against a £35,000 cost, a payback of 1.2 years.' },
];
