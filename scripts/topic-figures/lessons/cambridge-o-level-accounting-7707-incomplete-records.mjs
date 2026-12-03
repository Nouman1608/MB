// Figure for Cambridge O Level Accounting 7707, Incomplete records: the formulas for finding missing figures.
import { C } from '../style.mjs';
import { fig, table, note } from '../cambridge-o-level-accounting-helpers.mjs';

export const slug = 'cambridge-o-level-accounting-7707-incomplete-records';

export const figures = [
  { name: '01-missing-figure-formulas', after: '## Method 1: profit from the change in capital',
    svg: fig('Incomplete records: finding the missing figure', [
      table({ cols: [250, 570], size: 16, rows: [
        ['Missing figure', 'Formula'],
        ['Profit for the year', 'Closing capital − opening capital + drawings − capital introduced (negative = loss)'],
        ['Credit sales', 'Receipts from credit customers − opening trade receivables + closing trade receivables'],
        ['Credit purchases', 'Payments to credit suppliers − opening trade payables + closing trade payables'],
        ['Total sales', 'Credit sales + cash sales'],
        ['Expense for the year', 'Paid − owing at start + owing at end + prepaid at start − prepaid at end'],
        ['Missing closing inventory', 'Opening inventory + purchases − cost of sales'],
      ] }),
      note({ head: 'Mark-up, margin and inventory turnover', lines: [
        'Mark-up = gross profit / cost of sales × 100.  Margin = gross profit / revenue × 100.',
        'A mark-up of 25% makes revenue 125 for every 100 of cost, so the margin is 25/125 = 20%.',
        'Rate of inventory turnover = cost of sales / average inventory.',
      ], size: 16, fill: C.tealLight, edge: C.tealDark, headFill: C.tealDark }),
    ]),
    alt: 'Incomplete records formulas. Profit for the year is closing capital minus opening capital plus drawings minus capital introduced; a negative answer is a loss. Credit sales are receipts from credit customers minus opening trade receivables plus closing trade receivables. Credit purchases are payments to credit suppliers minus opening trade payables plus closing trade payables. Total sales are credit sales plus cash sales. An expense for the year is paid minus owing at the start plus owing at the end plus prepaid at the start minus prepaid at the end. Missing closing inventory is opening inventory plus purchases minus cost of sales. Mark-up is gross profit divided by cost of sales times 100; margin is gross profit divided by revenue times 100. A mark-up of 25% makes revenue 125 for every 100 of cost, so the margin is 25 divided by 125, which is 20%. Rate of inventory turnover is cost of sales divided by average inventory.',
    caption: 'The formulas for the figures missing from incomplete records, with the link between mark-up and margin.' },
];
