// Hollin Foods variance table.
import { C, t, fin, table, GOOD, BAD } from './_ocr-bus-afin-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-budgets-and-variances';

function build() {
  const f = (s) => ({ s, fill: GOOD, bold: true });
  const a = (s) => ({ s, fill: BAD, bold: true });
  const tb = table(50, 118, [{ w: 170, bold: true }, { w: 150, align: 'end' }, { w: 150, align: 'end' }, { w: 140, align: 'end' }, { w: 190, align: 'middle' }], [
    ['Item', 'Budget', 'Actual', 'Variance', 'Favourable or adverse'],
    ['Revenue', '£150,000', '£141,000', '£9,000', a('Adverse')],
    ['Materials', '£60,000', '£63,600', '£3,600', a('Adverse')],
    ['Labour', '£35,000', '£33,800', '£1,200', f('Favourable')],
    ['Overheads', '£25,000', '£25,500', '£500', a('Adverse')],
    [{ s: 'Profit', bold: true }, { s: '£30,000', bold: true }, { s: '£18,100', bold: true }, { s: '£11,900', bold: true }, a('Adverse')],
  ], { size: 17, zebra: false });
  const y = 118 + tb.h + 26;
  return fin('Hollin Foods: budget against actual', [tb.svg], y, [
    'Variance = actual − budget. Label it by its effect on profit.',
    'Check: −£9,000 − £3,600 + £1,200 − £500 = −£11,900 (the profit variance).',
    'Revenue is 6% below budget and profit is 39.7% below budget.',
    'With sales 6% down, materials should be about £56,400,',
    'so the real materials overspend is £7,200.',
  ]);
}

export const figures = [
  { name: '01-hollin-table', after: '### Worked example 1: calculating variances', svg: build(),
    alt: 'Variance table for Hollin Foods. Revenue budget 150,000 pounds, actual 141,000, variance 9,000 adverse. Materials budget 60,000, actual 63,600, variance 3,600 adverse. Labour budget 35,000, actual 33,800, variance 1,200 favourable. Overheads budget 25,000, actual 25,500, variance 500 adverse. Profit budget 30,000, actual 18,100, variance 11,900 adverse. The item variances add to the profit variance.',
    caption: 'Hollin Foods: item variances (actual minus budget, labelled by effect on profit) add up to the £11,900 adverse profit variance.' },
];
