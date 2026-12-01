// Edexcel IGCSE Business 4BS1, Accounts analysis: the six Appendix 4 ratios and their answer forms.
import { C, svg, t, card, text, pill, body } from '../edexcel-igcse-business-helpers.mjs';

export const slug = 'edexcel-igcse-business-4bs1-accounts-analysis';

function ratios() {
  const o = [];
  o.push(t(30, 130, 'Profitability: written as %', { size: 20, weight: 700, fill: C.tealDark }));
  const prof = [
    ['Gross profit margin', 'gross profit ÷ revenue × 100'],
    ['Operating profit margin', 'operating profit ÷ revenue × 100'],
    ['Markup', 'profit per item ÷ cost per item × 100'],
    ['ROCE', 'operating profit ÷ capital employed × 100'],
  ];
  prof.forEach(([n, f], i) => o.push(card(30, 148 + i * 112, 490, 98, n, [f, ['Write as: %', { weight: 700, fill: C.tealDark }]], { color: 'teal', top: 32, lh: 26 })));
  o.push(t(550, 130, 'Liquidity: written as x : 1', { size: 20, weight: 700, fill: C.olive }));
  o.push(card(550, 148, 330, 130, 'Current ratio', ['current assets', '÷ current liabilities', ['Write as: x : 1', { weight: 700, fill: C.olive }]], { color: 'sand', top: 32, lh: 26 }));
  o.push(card(550, 292, 330, 160, 'Acid test ratio', ['(current assets − inventory)', '÷ current liabilities', ['Inventory is left out:', { size: 15 }], ['it must be sold first', { size: 15 }]], { color: 'sand', top: 32, lh: 26 }));
  o.push(card(550, 462, 330, 162, 'Supporting lines', ['gross profit = revenue', '− cost of sales', 'operating profit = gross profit', '− other operating expenses'], { color: 'white', top: 32, lh: 26, size: 16 }));
  o.push(text(30, 668, ['Markup is the only one of the six that is based on cost.'], { size: 17, fill: C.muted, maxw: 840 }));
  return svg(900, 700, 'Six ratios and their answer forms', body(o));
}

export const figures = [
  { name: '01-six-ratios', after: '## The six formulae (Appendix 4)', svg: ratios(),
    alt: 'Six ratio cards. Profitability ratios written as percentages: gross profit margin is gross profit divided by revenue times 100; operating profit margin is operating profit divided by revenue times 100; markup is profit per item divided by cost per item times 100; ROCE is operating profit divided by capital employed times 100. Liquidity ratios written as x to 1: current ratio is current assets divided by current liabilities; acid test ratio is current assets minus inventory, divided by current liabilities. Supporting lines: gross profit equals revenue minus cost of sales, and operating profit equals gross profit minus other operating expenses.',
    caption: 'The six Appendix 4 ratios: four profitability ratios written as percentages and two liquidity ratios written as x : 1.' },
];
