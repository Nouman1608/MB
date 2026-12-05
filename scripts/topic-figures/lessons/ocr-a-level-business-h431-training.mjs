// Figure for OCR A Level Business H431, Training: Haddow Print TNA costs, benefits and payback.
import { C, table, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-training';

// Printed inputs; results recomputed and checked.
const dig = 18 * 420, hs = 9 * 150, cost = dig + hs;
const err = 14000 * 0.4, acc = 4200 * 0.5, ben = err + acc;
const all = 30 * 420 + 30 * 150;
if (dig !== 7560 || hs !== 1350 || cost !== 8910 || err !== 5600 || acc !== 2100 || ben !== 7700 || (cost / ben).toFixed(1) !== '1.2' || all !== 17100 || all - cost !== 8190) throw new Error('arithmetic check failed');

function tna() {
  const cols = [{ w: 380, bold: true }, { w: 260 }, { w: 200, align: 'end' }];
  const t1 = table(30, 100, cols, [
    ['Training needs analysis: cost', 'Working', 'Cost'],
    ['Digital training (18 staff)', '18 × £420', '£7,560'],
    ['Health and safety (9 staff)', '9 × £150', '£1,350'],
    [{ s: 'Total cost', bold: true, fill: C.cream }, { s: '', fill: C.cream }, { s: '£8,910', bold: true, fill: C.cream }],
  ], { size: 16, pad: 8 });
  const y2 = 100 + t1.h + 22;
  const t2 = table(30, y2, cols, [
    ['Estimated benefit each year', 'Working', 'Saving'],
    ['Fewer errors', '£14,000 × 40%', '£5,600'],
    ['Fewer accidents', '£4,200 × 50%', '£2,100'],
    [{ s: 'Total annual benefit', bold: true, fill: C.cream }, { s: '', fill: C.cream }, { s: '£7,700', bold: true, fill: C.cream }],
  ], { size: 16, pad: 8 });
  const y = y2 + t2.h + 26;
  return fin('Haddow Print: a TNA and its payback', [t1.svg, t2.svg], y, [
    'Payback = 8,910 ÷ 7,700 = 1.2 years.',
    'Training all 30 staff in both areas: 30 × £420 + 30 × £150 = £17,100.',
    'The TNA saves £17,100 − £8,910 = £8,190. The benefits are estimates.',
  ]);
}

export const figures = [
  { name: '01-tna-payback', after: '### Worked example 1: a TNA and its payback', svg: tna(),
    alt: 'Two tables for Haddow Print. Costs: digital training for 18 staff at 420 pounds is 7,560 pounds, health and safety training for 9 staff at 150 pounds is 1,350 pounds, total 8,910 pounds. Estimated annual benefits: fewer errors, 40 percent of 14,000 pounds, is 5,600 pounds; fewer accidents, 50 percent of 4,200 pounds, is 2,100 pounds; total 7,700 pounds. Payback is 8,910 divided by 7,700, which is 1.2 years. Training all 30 staff in both areas would cost 17,100 pounds, so the training needs analysis saves 8,190 pounds.',
    caption: 'Haddow Print: cost, estimated benefit and payback of training chosen by a TNA.' },
];
