// Figure for Cambridge O Level Accounting 7707, Interpretation of accounting ratios: the comment formula and reading the two margins together.
import { C } from '../style.mjs';
import { fig, table, flow, label } from '../cambridge-o-level-accounting-helpers.mjs';

export const slug = 'cambridge-o-level-accounting-7707-interpretation-of-accounting-ratios';

export const figures = [
  { name: '01-comment-and-margins', after: '## Profitability: reading the two margins together',
    svg: fig('Interpreting ratios', [
      label('The comment formula for each ratio'),
      flow({ steps: ['Direction and size', 'Meaning', 'Likely cause from the case', 'Consequence'], size: 16, gap: 30 }),
      label('Reading the margins together'),
      table({ cols: [440, 380], size: 16, boldFirst: false, rows: [
        ['Pattern', 'Look at'],
        ['Gross profit margin falls, profit margin falls by about the same', 'The trading section: selling prices, purchase prices, inventory'],
        ['Gross profit margin steady, profit margin falls', 'Expenses rising, or other income falling'],
        ['Gross profit margin falls, profit margin steady', 'Expenses or other income improved enough to offset'],
        ['Revenue and gross profit rise by the same %, margin steady', 'More units sold at unchanged prices and costs'],
      ] }),
    ]),
    alt: 'Interpreting ratios. The comment formula for each ratio has four parts: direction and size, meaning, likely cause from the case, and consequence. Reading the margins together: if the gross profit margin falls and the profit margin falls by about the same, look at the trading section, meaning selling prices, purchase prices and inventory. If the gross profit margin is steady and the profit margin falls, look at expenses rising or other income falling. If the gross profit margin falls and the profit margin is steady, expenses or other income improved enough to offset. If revenue and gross profit rise by the same percentage and the margin is steady, more units were sold at unchanged prices and costs.',
    caption: 'The four parts of a ratio comment, and what to look at when the gross profit margin and profit margin move.' },
];
