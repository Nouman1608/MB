// Figure for Cambridge O Level Accounting 7707, Other payables and other receivables: the four adjustments and their entries.
import { C } from '../style.mjs';
import { fig, table, note, label } from '../cambridge-o-level-accounting-helpers.mjs';

export const slug = 'cambridge-o-level-accounting-7707-other-payables-and-other-receivables';

export const figures = [
  { name: '01-four-adjustments', after: '## The four adjustments',
    svg: fig('The four year-end adjustments', [
      table({ cols: [250, 250, 160, 160], size: 15, rows: [
        ['Adjustment', 'Meaning', 'Debit', 'Credit'],
        ['Accrued expense', 'Incurred but unpaid at the year end', 'Expense account', 'Other payables'],
        ['Prepaid expense', 'Paid for a later period', 'Other receivables', 'Expense account'],
        ['Accrued income', 'Earned but not received at the year end', 'Other receivables', 'Income account'],
        ['Income received in advance', 'Received for a later period', 'Income account', 'Other payables'],
      ] }),
      label('Balance brought down: which side?'),
      table({ cols: [260, 280, 280], size: 16, rows: [
        ['Account', 'Debit b/d', 'Credit b/d'],
        ['Expense account', 'Prepaid expense', 'Accrued expense'],
        ['Income account', 'Accrued income', 'Income received in advance'],
      ] }),
      note({ lines: ['The statement of profit or loss shows the incomes earned and expenses incurred in the period, not the cash received or paid.'], size: 16 }),
    ]),
    alt: 'The four year-end adjustments. Accrued expense, incurred but unpaid: debit the expense account, credit other payables. Prepaid expense, paid for a later period: debit other receivables, credit the expense account. Accrued income, earned but not received: debit other receivables, credit the income account. Income received in advance: debit the income account, credit other payables. Balance brought down: an expense account has a debit balance b/d for a prepaid expense and a credit balance b/d for an accrued expense; an income account has a debit balance b/d for accrued income and a credit balance b/d for income received in advance. The statement of profit or loss shows incomes earned and expenses incurred in the period, not cash received or paid.',
    caption: 'The four adjustments for matching, their journal entries and the side each balance is brought down on.' },
];
