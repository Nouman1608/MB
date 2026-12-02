// Figure for Cambridge IGCSE Accounting 0452, 6.2 Interpretation of accounting ratios: what moves gross profit, and how to write a comment (from the revision notes).
import { Fig, grid, box } from '../cambridge-igcse-accounting-helpers.mjs';
import { C } from '../style.mjs';

export const slug = 'cambridge-igcse-accounting-0452-interpretation-of-accounting-ratios';

function fig() {
  const f = new Fig('What moves gross profit, and how to comment');
  f.add(grid(20, f.y, [{ w: 400, bold: true }, { w: 230, align: 'middle' }, { w: 230, align: 'middle' }], [
    ['Change', 'Gross profit', 'Gross profit margin'],
    ['More units sold, same price and cost', 'Up', 'No change'],
    ['Higher selling price', 'Up', 'Up'],
    ['Higher purchase price', 'Down', 'Down'],
    ['Closing inventory overstated', 'Up', 'Up (misleading)'],
    ['Closing inventory understated', 'Down', 'Down (misleading)'],
  ], { size: 17 }), 20);
  f.add(box(20, f.y, 860, 'Writing a comment: figures, then cause, then consequence', [
    'Trade receivables turnover rose from 30 to 41 days because longer credit was given to trade customers; cash is collected more slowly, which weakens liquidity.',
    ['Profit for the year = gross profit + other income - expenses.', { weight: 700 }],
  ], { fill: C.cream, edge: C.olive, headFill: C.olive }), 0);
  return f.out(14);
}

export const figures = [
  { name: '01-gross-profit-and-comments', after: '## Tracing gross profit to its causes', svg: fig(),
    alt: 'Table of what moves gross profit. More units sold at the same price and cost: gross profit up, margin no change. Higher selling price: both up. Higher purchase price: both down. Closing inventory overstated: both up, which is misleading. Closing inventory understated: both down, which is misleading. Below, how to write a comment: figures, then cause, then consequence. For example, trade receivables turnover rose from 30 to 41 days because longer credit was given to trade customers; cash is collected more slowly, which weakens liquidity. Profit for the year equals gross profit plus other income minus expenses.',
    caption: 'Trace a change in gross profit to its cause, then write figures, cause and consequence.' },
];
