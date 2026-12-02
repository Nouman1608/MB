// Figures for AQA A-level Business 7132, 3.5.1 Setting financial objectives (gross, operating and profit for the year).
import { C, table, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-setting-financial-objectives';

function profits() {
  const cols = [{ w: 330, bold: true }, { w: 280 }, { w: 190, align: 'end' }];
  const hl = (s) => ({ s, bold: true, fill: '#dce9e7' });
  const tb = table(50, 100, cols, [
    ['Line', 'Calculation', 'Amount'],
    ['Revenue', '', '£2,400,000'],
    ['Cost of sales', '', '£1,440,000'],
    [hl('Gross profit'), hl('revenue − cost of sales'), hl('£960,000 (40%)')],
    ['Operating expenses', '', '£720,000'],
    [hl('Operating profit'), hl('gross profit − operating expenses'), hl('£240,000 (10%)')],
    ['Interest', '', '£40,000'],
    ['Profit before tax', 'operating profit − net finance costs', '£200,000'],
    ['Tax at 20%', '', '£40,000'],
    [hl('Profit for the year'), hl('profit before tax − tax'), hl('£160,000 (6.7%)')],
  ], { size: 16, zebra: false });
  const y = 100 + tb.h + 30;
  return fin('Three levels of profit (via profit before tax)', [tb.svg], y, [
    'Margins are a percentage of revenue.',
    'Gross profit shows pricing, materials costs and production efficiency.',
    'Operating profit shows how well overheads are controlled.',
    'Profit for the year is what is left for shareholders.',
  ]);
}

export const figures = [
  { name: '01-three-levels-of-profit', after: '## Gross profit, operating profit and profit for the year', svg: profits(),
    alt: 'Worked example of three levels of profit. Revenue £2,400,000 less cost of sales £1,440,000 gives gross profit £960,000, a 40 percent margin. Less operating expenses £720,000 gives operating profit £240,000, 10 percent. Less interest £40,000 gives profit before tax £200,000; tax at 20 percent is £40,000, leaving profit for the year of £160,000, 6.7 percent.',
    caption: 'Gross profit, operating profit and profit for the year, worked from revenue.' },
];
