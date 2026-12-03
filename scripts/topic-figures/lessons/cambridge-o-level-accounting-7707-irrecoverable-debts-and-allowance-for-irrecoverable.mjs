// Figure for Cambridge O Level Accounting 7707, Irrecoverable debts and the allowance: the entries at a glance and the three-line method.
import { C } from '../style.mjs';
import { fig, table, note } from '../cambridge-o-level-accounting-helpers.mjs';

export const slug = 'cambridge-o-level-accounting-7707-irrecoverable-debts-and-allowance-for-irrecoverable';

export const figures = [
  { name: '01-entries-at-a-glance', after: '## The allowance for irrecoverable debts',
    svg: fig('Irrecoverable debts and the allowance', [
      table({ cols: [250, 200, 190, 180], size: 15, rows: [
        ['Event', 'Debit', 'Credit', 'Profit or loss'],
        ['Write off a debt', 'Irrecoverable debts', 'Customer', 'Expense'],
        ['Reinstate a recovered debt', 'Customer', 'Irrecoverable debts recovered', 'Income'],
        ['Receive the recovered amount', 'Bank', 'Customer', 'None: cash entry'],
        ['Create allowance', 'Statement of profit or loss', 'Allowance', 'Expense (full amount)'],
        ['Increase allowance', 'Statement of profit or loss', 'Allowance', 'Expense (increase only)'],
        ['Decrease allowance', 'Allowance', 'Statement of profit or loss', 'Income (decrease only)'],
      ] }),
      note({ head: 'Three-line method for the allowance', lines: ['Trade receivables after write-offs = X', 'Allowance required = X × %', 'Change = allowance required − last year’s allowance: an expense if more, income if less', 'The whole allowance is deducted from trade receivables; only its change goes to the statement of profit or loss.'], size: 16 }),
    ]),
    alt: 'Irrecoverable debts and the allowance, entries at a glance. Write off a debt: debit irrecoverable debts, credit the customer; an expense. Reinstate a recovered debt: debit the customer, credit irrecoverable debts recovered; income. Receive the recovered amount: debit bank, credit the customer; a cash entry only. Create the allowance: debit the statement of profit or loss, credit the allowance; expense of the full amount. Increase the allowance: same entry; expense of the increase only. Decrease the allowance: debit the allowance, credit the statement of profit or loss; income of the decrease only. Three-line method: trade receivables after write-offs, allowance required as a percentage, change equal to allowance required minus last year’s allowance. The whole allowance is deducted from trade receivables; only its change goes to the statement of profit or loss.',
    caption: 'The journal entries for writing off and recovering debts and for creating, increasing and decreasing the allowance.' },
];
