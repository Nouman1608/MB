// Figures for IB DP Business 3.5 Profitability and liquidity ratio analysis.
// Formulae are the guide's own, as printed in the lesson; no example numbers.
import { C, t, fin, box, row } from './_ibdp-business-helpers.mjs';

export const slug = 'ib-dp-business-3-5';

function formulae() {
  const o = [];
  o.push(t(50, 118, 'Profitability (percentages)', { size: 20, weight: 700, fill: C.tealDark }));
  const specs1 = [
    { title: 'Gross profit margin', body: '(gross profit ÷ sales revenue) × 100', tone: 'teal', size: 15 },
    { title: 'Profit margin', body: '(profit before interest and tax ÷ sales revenue) × 100', tone: 'teal', size: 15 },
    { title: 'ROCE', body: '(profit before interest and tax ÷ capital employed) × 100', tone: 'teal', size: 15 },
  ];
  const r1 = row(50, 132, [260, 260, 260], specs1, 10);
  o.push(r1.svg);
  const y2 = 132 + r1.h + 44;
  o.push(t(50, y2 - 14, 'Liquidity (ratios)', { size: 20, weight: 700, fill: C.blue }));
  const r2 = row(50, y2, [395, 395], [
    { title: 'Current ratio', body: 'current assets ÷ current liabilities', tone: 'blue', size: 15 },
    { title: 'Acid test (quick) ratio', body: '(current assets − stock) ÷ current liabilities', tone: 'blue', size: 15 },
  ], 10);
  o.push(r2.svg);
  return fin('The five ratio formulae', o, y2 + r2.h + 30, [
    'Capital employed = non-current liabilities + equity.',
    'Gross profit = sales revenue − cost of sales.',
    'Use "percentage points" for the difference between two percentages.',
  ]);
}

export const figures = [
  { name: '01-ratio-formulae', after: '## The five formulae', svg: formulae(),
    alt: 'The five formulae. Profitability: gross profit margin is gross profit divided by sales revenue times 100; profit margin is profit before interest and tax divided by sales revenue times 100; ROCE is profit before interest and tax divided by capital employed times 100. Liquidity: current ratio is current assets divided by current liabilities; acid test ratio is current assets minus stock, divided by current liabilities. Capital employed equals non-current liabilities plus equity.',
    caption: 'Profitability and liquidity formulae, with the definition of capital employed.' },
];
