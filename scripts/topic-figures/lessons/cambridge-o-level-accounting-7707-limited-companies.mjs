// Figure for Cambridge O Level Accounting 7707, Limited companies: where items go and the profit and retained earnings chains.
import { C } from '../style.mjs';
import { fig, table, note } from '../cambridge-o-level-accounting-helpers.mjs';

export const slug = 'cambridge-o-level-accounting-7707-limited-companies';

export const figures = [
  { name: '01-where-each-item-goes', after: '## Equity and what changes each part',
    svg: fig('Limited company: where each item goes', [
      table({ cols: [230, 190, 230, 170], size: 15, rows: [
        ['Item', 'Profit or loss', 'Changes in equity', 'Financial position'],
        ['Debenture interest for the year', 'Finance costs', '', 'Unpaid part: other payables'],
        ['Dividends paid', 'Never', 'Deducted from retained earnings', 'Lower bank'],
        ['Profit for the year', 'Final line', 'Added to retained earnings', 'Inside retained earnings'],
        ['Transfer to general reserve', 'Never', 'Out of retained earnings, into general reserve', 'Both closing balances'],
        ['New shares issued for cash', 'Never', 'Added to share capital', 'Higher share capital and bank'],
        ['Debentures', 'Never', 'Never', 'Non-current liabilities'],
      ] }),
      note({ head: 'Chains to memorise', lines: [
        'Profit from operations = gross profit − expenses.  Profit for the year = profit from operations − finance costs.',
        'Closing retained earnings = opening balance + profit for the year − transfer to general reserve − preference dividend − ordinary dividend.',
        'Closing equity = opening equity + shares issued + profit for the year − dividends.',
      ], size: 15, fill: C.tealLight, edge: C.tealDark, headFill: C.tealDark }),
    ]),
    alt: 'Limited company: where each item goes. Debenture interest for the year is a finance cost in the statement of profit or loss, with any unpaid part in other payables. Dividends paid never appear in the statement of profit or loss; they are deducted from retained earnings and lower the bank. Profit for the year is the final line of the statement of profit or loss and is added to retained earnings. A transfer to general reserve never appears in the statement of profit or loss; it moves from retained earnings to general reserve. New shares issued for cash are added to share capital and raise bank. Debentures are non-current liabilities. Chains: profit from operations is gross profit minus expenses; profit for the year is profit from operations minus finance costs; closing retained earnings are the opening balance plus profit for the year minus the transfer to general reserve minus the preference and ordinary dividends; closing equity is opening equity plus shares issued plus profit for the year minus dividends.',
    caption: 'Where company items appear in each statement, and the chains for profit, retained earnings and equity.' },
];
