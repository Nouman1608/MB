// Figure for Cambridge O Level Accounting 7707, Clubs and societies: club terms for business terms and the key workings.
import { C } from '../style.mjs';
import { fig, table, note } from '../cambridge-o-level-accounting-helpers.mjs';

export const slug = 'cambridge-o-level-accounting-7707-clubs-and-societies';

export const figures = [
  { name: '01-club-words-and-workings', after: '## Why clubs use different accounts',
    svg: fig('Club accounts: words and workings', [
      table({ cols: [410, 410], size: 17, boldFirst: false, rows: [
        ['Business', 'Club'],
        ['Capital', 'Accumulated fund'],
        ['Profit for the year', 'Surplus of income over expenditure'],
        ['Loss for the year', 'Deficit of expenditure over income'],
        ['Statement of profit or loss', 'Income and expenditure account'],
        ['Cash book summary', 'Receipts and payments account'],
      ] }),
      note({ head: 'Key workings', lines: [
        'Accumulated fund = total assets − total liabilities.',
        'Subscriptions income = received − arrears at start + advance at start + arrears at end − advance at end.',
        'Profit on refreshments = sales − cost of refreshments sold.',
        'Closing accumulated fund = opening accumulated fund + surplus (or − deficit).',
      ], size: 16, fill: C.tealLight, edge: C.tealDark, headFill: C.tealDark }),
    ]),
    alt: 'Club accounts compared with business accounts. Capital becomes the accumulated fund; profit for the year becomes a surplus of income over expenditure; loss for the year becomes a deficit of expenditure over income; the statement of profit or loss becomes the income and expenditure account; the cash book summary becomes the receipts and payments account. Key workings: accumulated fund is total assets minus total liabilities. Subscriptions income is received minus arrears at the start plus advance at the start plus arrears at the end minus advance at the end. Profit on refreshments is sales minus the cost of refreshments sold. Closing accumulated fund is the opening accumulated fund plus the surplus or minus the deficit.',
    caption: 'The club word for each business word, and the four workings used in club accounts.' },
];
