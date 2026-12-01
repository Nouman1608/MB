// Figure for Cambridge O Level Accounting 7707, Partnerships: the appropriation account layout and capital versus current accounts.
import { C } from '../style.mjs';
import { fig, table, cards, note } from '../cambridge-o-level-accounting-helpers.mjs';

export const slug = 'cambridge-o-level-accounting-7707-partnerships';

export const figures = [
  { name: '01-appropriation-layout', after: '## Where each item goes',
    svg: fig('Partnership appropriation account', [
      table({ cols: [600, 220], size: 16, boldFirst: false, head: false, aligns: ['start', 'end'], rows: [
        [{ t: 'Profit for the year (after partners’ loan interest)', bold: true }, 'X'],
        ['Add: interest on drawings (each partner)', 'X'],
        ['Less: interest on capital (each partner)', '(X)'],
        ['Less: salaries (each partner)', '(X)'],
        [{ t: 'Residual profit', bold: true }, { t: 'X', bold: true }],
        ['Shared: Partner A (profit-sharing ratio)', 'X'],
        ['Shared: Partner B (profit-sharing ratio)', 'X'],
      ] }),
      note({ lines: ['A partner’s loan interest is an expense in the statement of profit or loss, not an appropriation.', 'If the residual is a loss, share it in the profit-sharing ratio and debit it to the current accounts.'], size: 16 }),
      cards({ items: [
        { head: 'Capital account', lines: ['A partner’s long-term investment', 'Usually fixed'], fill: C.cream, edge: C.olive, bullet: false },
        { head: 'Current account', lines: ['Yearly appropriations and drawings', 'Interest on capital and salary on the credit side; drawings and interest on drawings on the debit side'], fill: C.tealLight, edge: C.tealDark, bullet: false },
      ], size: 15 }),
    ]),
    alt: 'Partnership appropriation account layout. Start with profit for the year after partners’ loan interest. Add interest on drawings for each partner. Less interest on capital for each partner. Less salaries for each partner. The result is the residual profit, which is shared between Partner A and Partner B in the profit-sharing ratio. A partner’s loan interest is an expense in the statement of profit or loss, not an appropriation. If the residual is a loss, it is shared in the profit-sharing ratio and debited to the current accounts. A capital account records a partner’s long-term investment and is usually fixed. A current account records yearly appropriations and drawings: interest on capital and salary are credited; drawings and interest on drawings are debited.',
    caption: 'How profit is appropriated between partners, and the difference between capital and current accounts.' },
];
