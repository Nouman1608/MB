// Figure for Cambridge O Level Accounting 7707, Double entry: which side increases each account type, and balancing an account.
import { fig, table, flow, note, label } from '../cambridge-o-level-accounting-helpers.mjs';

export const slug = 'cambridge-o-level-accounting-7707-the-double-entry-system-of-book-keeping';

export const figures = [
  { name: '01-rule-and-balancing', after: '## 3. Balancing an account',
    svg: fig('Double entry: the rule and balancing', [
      label('Every transaction: one debit, one credit, same amount'),
      table({ cols: [330, 245, 245], rows: [
        ['Account type', 'Increase', 'Decrease'],
        ['Assets, expenses, drawings', 'Debit', 'Credit'],
        ['Liabilities, capital, income', 'Credit', 'Debit'],
      ], size: 18, aligns: ['start', 'middle', 'middle'] }),
      label('Balancing an account in four steps'),
      flow({ steps: ['1. Total each side', '2. Difference on the smaller side as Balance c/d', '3. Total both sides on the same line', '4. Balance b/d on the opposite side'], size: 16, gap: 30 }),
      note({ lines: ['A balance b/d on the debit side is a debit balance; on the credit side it is a credit balance.'], size: 17 }),
    ]),
    alt: 'Double entry rule: every transaction has one debit and one credit of the same amount. Assets, expenses and drawings increase on the debit side and decrease on the credit side. Liabilities, capital and income increase on the credit side and decrease on the debit side. Balancing an account in four steps: total each side; write the difference on the smaller side as balance c/d; total both sides on the same line; bring the balance down as balance b/d on the opposite side. A balance b/d on the debit side is a debit balance and on the credit side a credit balance.',
    caption: 'Which side increases each type of account, and the four steps for balancing an account.' },
];
