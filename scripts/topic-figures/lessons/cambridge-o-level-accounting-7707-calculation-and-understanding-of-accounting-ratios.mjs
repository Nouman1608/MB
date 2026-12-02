// Figure for Cambridge O Level Accounting 7707, Calculation of accounting ratios: the ten syllabus formulas grouped by what they measure.
import { C } from '../style.mjs';
import { fig, table, note } from '../cambridge-o-level-accounting-helpers.mjs';

export const slug = 'cambridge-o-level-accounting-7707-calculation-and-understanding-of-accounting-ratios';

const grp = (s) => [{ t: s, bold: true, fill: C.tealDark }, '', ''];

export const figures = [
  { name: '01-ten-formulas', after: '## The ten formulas and what each measures',
    svg: fig('The ten accounting ratio formulas', [
      table({ cols: [270, 410, 140], size: 15, boldFirst: false, rows: [
        ['Ratio', 'Formula', 'Answer as'],
        grp('Profitability'),
        ['Gross profit margin', 'Gross profit / Revenue × 100', '%'],
        ['Mark-up', 'Gross profit / Cost of sales × 100', '%'],
        ['Profit margin', 'Profit for the year / Revenue × 100', '%'],
        ['ROCE', 'Profit for the year before interest / Capital employed × 100', '%'],
        grp('Liquidity'),
        ['Current (working capital) ratio', 'Current assets / Current liabilities', 'ratio'],
        ['Acid test (liquid) ratio', '(Current assets − inventory) / Current liabilities', 'ratio'],
        grp('Efficiency'),
        ['Rate of inventory turnover', 'Cost of sales / Average inventory', 'times'],
        ['Inventory turnover', 'Average inventory / Cost of sales × 365', 'days'],
        ['Trade receivables turnover', 'Trade receivables / Credit sales × 365', 'days'],
        ['Trade payables turnover', 'Trade payables / Credit purchases × 365', 'days'],
      ] }),
      note({ lines: ['Capital employed = issued shares + reserves + non-current liabilities.', 'Average inventory = (opening inventory + closing inventory) / 2.'], size: 16 }),
    ], { g: 14 }),
    alt: 'The ten accounting ratio formulas. Profitability: gross profit margin is gross profit divided by revenue times 100; mark-up is gross profit divided by cost of sales times 100; profit margin is profit for the year divided by revenue times 100; ROCE is profit for the year before interest divided by capital employed times 100. Liquidity: current ratio is current assets divided by current liabilities; acid test ratio is current assets minus inventory divided by current liabilities. Efficiency: rate of inventory turnover is cost of sales divided by average inventory, in times; inventory turnover is average inventory divided by cost of sales times 365, in days; trade receivables turnover is trade receivables divided by credit sales times 365, in days; trade payables turnover is trade payables divided by credit purchases times 365, in days. Capital employed is issued shares plus reserves plus non-current liabilities; average inventory is opening plus closing inventory divided by 2.',
    caption: 'The ten ratio formulas grouped as profitability, liquidity and efficiency, with the units each answer is given in.' },
];
