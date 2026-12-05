// Figure for OCR A Level Business H431: external influences on marketing (three worked calculations).
import { C, svg, t, row, eq } from './_ocr-bus-12-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-external-influences-on-marketing';

// Independent checks of every printed figure.
const pre = 2.0e6 * (1 + 1.8 * -0.03), bud = 1.5e6 * (1 + -0.4 * -0.03);
eq(pre, 1892000, 'premium'); eq(bud, 1518000, 'budget'); eq(pre + bud, 3410000, 'total'); eq(3.5e6 - (pre + bud), 90000, 'fall');
eq(50 * 1.25, 62.5, 'usd1'); eq(50 * 1.4, 70, 'usd2'); eq((70 - 62.5) / 62.5 * 100, 12, 'rise'); eq(-1.5 * 12, -18, 'qty');
eq((4 - 2.6 - 0.06) * 2e6, 2680000, 'absorb'); eq(2e6 * (1 - 1.2 * 0.015), 1964000, 'bags'); eq(1964000 * (4.06 - 2.66), 2749600, 'pass on');

function fig() {
  const r = row(25, 100, [250, 250, 310], [
    { title: 'Income falls 3%', anchor: 'start', size: 15, body: [
      'Premium, YED +1.8:', '1.8 × (−3%) = −5.4%', '£2.0m becomes £1.892m',
      'Budget, YED −0.4:', '−0.4 × (−3%) = +1.2%', '£1.5m becomes £1.518m',
      'Total £3.410m against £3.5m:', 'a fall of £90,000'] },
    { title: 'Stronger pound', anchor: 'start', size: 15, tone: 'cream', body: [
      'A £50 pan:', '$1.25: £50 × 1.25 = $62.50', '$1.40: £50 × 1.40 = $70.00',
      'Rise = 7.50 ÷ 62.50 = 12%',
      'PED −1.5 on the quantity:', '−1.5 × 12% = −18%', 'change in quantity'] },
    { title: 'New packaging rule', anchor: 'start', size: 15, tone: 'rust', body: [
      '+£0.06 a bag; 2,000,000 bags;', 'price £4.00; variable cost £2.60',
      'Absorb: £1.34 × 2,000,000', '= £2,680,000',
      'Pass on at £4.06, PED −1.2:', 'bags fall 1.8% to 1,964,000;', '£1.40 × 1,964,000 = £2,749,600'] },
  ], 20);
  const H = 100 + r.h + 80;
  const body = r.svg + t(450, 100 + r.h + 42, 'Worked examples: Cavell Home Goods (first two) and Teague Snacks (third).', { size: 16, anchor: 'middle', fill: C.muted });
  return svg(900, H, 'Three external changes, calculated', body);
}

export const figures = [
  { name: '01-three-calcs', after: '### Worked example 3: the cost of a new law', svg: fig(),
    alt: 'Three worked calculations. Income falls 3 percent: premium sales fall 5.4 percent to 1.892 million pounds, budget sales rise 1.2 percent to 1.518 million, total 3.410 million, a fall of 90,000 pounds. A £50 pan is $62.50 at $1.25 and $70.00 at $1.40, a 12 percent rise, so quantity falls 18 percent at price elasticity minus 1.5. A packaging rule adds 6 pence a bag: absorbing gives 2,680,000 pounds, passing it on at 4.06 pounds gives 2,749,600 pounds.',
    caption: 'Three external changes worked through: a recession, an exchange rate and a new packaging rule.' },
];
