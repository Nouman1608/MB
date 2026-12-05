// Figure for OCR A Level Business H431, The market, market size and growth: Greystone Pet Foods (sales up 12%, market up 15%, share falls).
import { table, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-the-market-market-size-and-growth';

// Printed inputs; results recomputed and checked.
const s1 = 18, s2 = 20.16, m1 = 120, m2 = 138;
const sg = ((s2 - s1) / s1) * 100, mg = ((m2 - m1) / m1) * 100, sh1 = (s1 / m1) * 100, sh2 = (s2 / m2) * 100, hold = 0.15 * m2;
if (Math.round(sg) !== 12 || Math.round(mg) !== 15 || sh1.toFixed(1) !== '15.0' || sh2.toFixed(1) !== '14.6' || hold.toFixed(1) !== '20.7') throw new Error('arithmetic check failed');

function share() {
  const cols = [{ w: 200, bold: true }, { w: 170 }, { w: 170 }, { w: 300 }];
  const tb = table(30, 100, cols, [
    ['Measure', 'Last year', 'This year', 'Change and working'],
    ['Greystone sales', '£18m', '£20.16m', '+12%: (20.16 − 18) ÷ 18 × 100'],
    ['Market size', '£120m', '£138m', '+15%: (138 − 120) ÷ 120 × 100'],
    ['Greystone market share', '15.0% (18 ÷ 120 × 100)', '14.6% (20.16 ÷ 138 × 100)', 'Share falls'],
  ], { size: 16, pad: 9 });
  const y = 100 + tb.h + 26;
  return fin('Rising sales, falling market share', [tb.svg], y, [
    'Greystone grew more slowly than the market (12% against 15%), so its share fell.',
    'To keep a 15% share, sales needed to be 0.15 × £138m = £20.7m.',
    'Rising sales do not prove rising share.',
  ]);
}

export const figures = [
  { name: '01-share', after: '### Worked example 3: is the business really doing well?', svg: share(),
    alt: 'Table for Greystone Pet Foods. Sales rose from 18 million pounds to 20.16 million pounds, up 12 percent. The market rose from 120 million pounds to 138 million pounds, up 15 percent. Market share fell from 15.0 percent to 14.6 percent. To keep a 15 percent share, sales needed to be 20.7 million pounds.',
    caption: 'Greystone Pet Foods: sales grew 12% but the market grew 15%, so market share fell.' },
];
