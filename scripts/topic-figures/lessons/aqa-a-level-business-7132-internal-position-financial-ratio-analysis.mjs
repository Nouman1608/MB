// Figures for AQA A-level Business 7132, 3.7.1 Internal position: financial ratio analysis (formulas).
import { C, table, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-internal-position-financial-ratio-analysis';

function formulas() {
  const cols = [{ w: 190, bold: true }, { w: 490 }, { w: 120 }];
  const tb = table(50, 100, cols, [
    ['Ratio', 'Formula', 'Unit'],
    ['ROCE', 'operating profit ÷ capital employed × 100', '%'],
    ['Current ratio', 'current assets ÷ current liabilities', 'x : 1'],
    ['Gearing', 'non-current liabilities ÷ capital employed × 100', '%'],
    ['Receivables days', 'receivables ÷ revenue × 365', 'days'],
    ['Payables days', 'payables ÷ cost of sales × 365', 'days'],
    ['Inventory turnover', 'cost of sales ÷ inventory', 'times a year'],
  ], { size: 17 });
  const y = 100 + tb.h + 30;
  return fin('Six financial ratios', [tb.svg], y, [
    'ROCE uses operating profit, not revenue.',
    'Receivables days use revenue; payables days use cost of sales.',
    'Gearing uses non-current liabilities, not all liabilities.',
  ]);
}

export const figures = [
  { name: '01-ratio-formulas', after: '## The ratios', svg: formulas(),
    alt: 'Table of six financial ratios with formulas and units. ROCE is operating profit divided by capital employed times 100. Current ratio is current assets divided by current liabilities. Gearing is non-current liabilities divided by capital employed times 100. Receivables days is receivables divided by revenue times 365. Payables days is payables divided by cost of sales times 365. Inventory turnover is cost of sales divided by inventory.',
    caption: 'The six ratios and their formulas.' },
];
