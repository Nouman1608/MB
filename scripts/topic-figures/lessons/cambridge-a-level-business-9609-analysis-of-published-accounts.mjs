import { make, table } from '../cambridge-a-business-helpers.mjs';
const m = make('cambridge-a-level-business-9609-analysis-of-published-accounts');
export const slug = m.slug;
export const figures = m.figures;

m.add('01-ratio-formulas',
  table({ title: 'The 12 ratio formulas and their units', head: ['Ratio', 'Formula', 'Unit'], widths: [200, 470, 170], size: 16,
    rows: [
      ['Current ratio', 'Current assets ÷ current liabilities', 'Ratio, e.g. 1.5 : 1'],
      ['Acid test ratio', '(Current assets − inventory) ÷ current liabilities', 'Ratio'],
      ['Gross profit margin', 'Gross profit ÷ revenue × 100', '%'],
      ['Profit margin', 'Profit from operations ÷ revenue × 100', '%'],
      ['ROCE', 'Profit from operations ÷ capital employed × 100', '%'],
      ['Rate of inventory turnover', 'Cost of sales ÷ average inventory', 'Times'],
      ['Trade receivables turnover', 'Trade receivables ÷ credit sales × 365', 'Days'],
      ['Trade payables turnover', 'Trade payables ÷ credit purchases × 365', 'Days'],
      ['Gearing', 'Non-current liabilities ÷ capital employed × 100', '%'],
      ['Dividend yield', 'Dividend per share ÷ market price per share × 100', '%'],
      ['Dividend cover', 'Profit for the year ÷ annual dividend', 'Times'],
      ['P/E ratio', 'Market price per share ÷ earnings per share', 'No unit'],
    ],
    take: 'Capital employed = issued shares + reserves + non-current liabilities. Average inventory = (opening + closing) ÷ 2.', takeHead: 'Two definitions to use' }),
  'A table of the twelve ratios in section 10.2 with the formula and the unit of each: current ratio, acid test, gross profit margin, profit margin, ROCE, inventory turnover, receivables and payables days, gearing, dividend yield, dividend cover and P/E ratio. Capital employed is issued shares plus reserves plus non-current liabilities.',
  'The twelve ratios: write the formula first, then give the unit.',
  '## The ratios');
