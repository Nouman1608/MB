// Figure for Cambridge IGCSE Accounting 0452, 6.1 Calculation and understanding of accounting ratios: the ten formulas (from the revision notes).
import { Fig, grid, foot } from '../cambridge-igcse-accounting-helpers.mjs';

export const slug = 'cambridge-igcse-accounting-0452-calculation-and-understanding-of-accounting-ratios';

function fig() {
  const f = new Fig('The ten syllabus formulas');
  f.add(grid(20, f.y, [{ w: 130, bold: true }, { w: 250 }, { w: 400 }, { w: 80, align: 'middle' }], [
    ['Group', 'Ratio', 'Formula', 'Unit'],
    ['Profitability', 'Gross profit margin', 'gross profit ÷ revenue × 100', '%'],
    ['Profitability', 'Mark-up', 'gross profit ÷ cost of sales × 100', '%'],
    ['Profitability', 'Profit margin', 'profit for the year ÷ revenue × 100', '%'],
    ['Profitability', 'Return on capital employed', 'profit for the year before interest ÷ capital employed × 100', '%'],
    ['Liquidity', 'Current (working capital) ratio', 'current assets ÷ current liabilities', 'x : 1'],
    ['Liquidity', 'Acid test (liquid) ratio', '(current assets − inventory) ÷ current liabilities', 'x : 1'],
    ['Efficiency', 'Rate of inventory turnover', 'cost of sales ÷ average inventory', 'times'],
    ['Efficiency', 'Inventory turnover', 'average inventory ÷ cost of sales × 365', 'days'],
    ['Efficiency', 'Trade receivables turnover', 'trade receivables ÷ credit sales × 365', 'days'],
    ['Efficiency', 'Trade payables turnover', 'trade payables × 365 ÷ credit purchases', 'days'],
  ], { size: 16 }), 8);
  f.add(foot(24, f.y, 850, 'Capital employed = issued shares + reserves + non-current liabilities. Only the syllabus formulas are accepted.'), 0);
  return f.out();
}

export const figures = [
  { name: '01-ten-formulas', after: '## The ten formulas and what they measure', svg: fig(),
    alt: 'Table of the ten syllabus ratios with formulas and units. Profitability: gross profit margin is gross profit divided by revenue times 100; mark-up is gross profit divided by cost of sales times 100; profit margin is profit for the year divided by revenue times 100; return on capital employed is profit for the year before interest divided by capital employed times 100. Liquidity: current ratio is current assets divided by current liabilities; acid test ratio is current assets less inventory divided by current liabilities. Efficiency: rate of inventory turnover is cost of sales divided by average inventory, in times; inventory turnover is average inventory divided by cost of sales times 365, in days; trade receivables turnover is trade receivables divided by credit sales times 365; trade payables turnover is trade payables times 365 divided by credit purchases. Capital employed is issued shares plus reserves plus non-current liabilities.',
    caption: 'The ten formulas by group, with the unit each answer is given in.' },
];
