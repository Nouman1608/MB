// Figure for Cambridge O Level Accounting 7707, Correction of errors: the routine, the six corrections and the suspense account rule.
import { C } from '../style.mjs';
import { fig, table, flow, note } from '../cambridge-o-level-accounting-helpers.mjs';

export const slug = 'cambridge-o-level-accounting-7707-correction-of-errors';

export const figures = [
  { name: '01-routine-and-corrections', after: '## Correcting errors that do not affect the trial balance',
    svg: fig('Correcting errors', [
      flow({ steps: ['Done: the entries actually made', 'Should have been: the correct entries', 'Correction: the difference, as a journal entry'], size: 16, gap: 34 }),
      table({ cols: [200, 620], size: 16, rows: [
        ['Error', 'Correction pattern'],
        ['Omission', 'Make the full entry now'],
        ['Commission', 'Debit or credit the wrong account to cancel it; post to the right one'],
        ['Principle', 'Move the amount from the wrong class to the right class'],
        ['Original entry', 'Correct the difference only, in both accounts'],
        ['Complete reversal', 'Correct twice the amount'],
        ['Compensating', 'Reverse each error; the two halves are usually different accounts'],
      ] }),
      note({ head: 'Suspense account', lines: ['Debit total of the trial balance larger: difference on the credit side of suspense.', 'Credit total larger: difference on the debit side of suspense.', 'When every error is corrected, the suspense account has no balance.'], size: 16, fill: C.cream, edge: C.olive, headFill: C.olive }),
    ]),
    alt: 'Correcting errors. The routine is done, should have been, correction: write the entries actually made, then the correct entries; the correcting journal entry is the difference. Six corrections that do not use suspense: omission, make the full entry now; commission, cancel the wrong account and post to the right one; principle, move the amount from the wrong class to the right class; original entry, correct the difference only in both accounts; complete reversal, correct twice the amount; compensating, reverse each error. Suspense account: if the debit total of the trial balance is larger the difference goes on the credit side of suspense, and if the credit total is larger it goes on the debit side. When every error is corrected the suspense account has no balance.',
    caption: 'The correction routine, how each of the six hidden errors is put right, and which side the suspense account difference goes on.' },
];
