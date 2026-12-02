// Figure for Cambridge O Level Accounting 7707, Sole traders: how each year-end adjustment affects the two statements.
import { C } from '../style.mjs';
import { fig, table, note } from '../cambridge-o-level-accounting-helpers.mjs';

export const slug = 'cambridge-o-level-accounting-7707-sole-traders';

export const figures = [
  { name: '01-adjustments-quick-table', after: '## Adjustments and where they go',
    svg: fig('Adjustments: where each one goes', [
      table({ cols: [280, 270, 270], size: 16, rows: [
        ['Adjustment of X', 'Profit or loss statement', 'Financial position / other'],
        ['Depreciation', 'Expense +X', 'Accumulated depreciation +X'],
        ['Wages owing', 'Wages +X', 'Other payables +X'],
        ['Rent prepaid', 'Rent −X', 'Other receivables +X'],
        ['Commission owed to the business', 'Income +X', 'Other receivables +X'],
        ['Rent received in advance', 'Income −X', 'Other payables +X'],
        ['Debt written off', 'Expense +X', 'Trade receivables −X'],
        ['Allowance increased', 'Expense +X', 'Allowance (deduction) +X'],
        ['Goods taken for own use', 'Purchases −X', 'Drawings +X'],
        ['Private bill paid by the business', 'Expense −X', 'Drawings +X'],
      ] }),
      note({ lines: ['Capital = opening capital + capital introduced + profit − drawings.'], size: 16, align: 'middle' }),
    ]),
    alt: 'How each year-end adjustment of X affects the two statements. Depreciation: expense up X, accumulated depreciation up X. Wages owing: wages up X, other payables up X. Rent prepaid: rent down X, other receivables up X. Commission owed to the business: income up X, other receivables up X. Rent received in advance: income down X, other payables up X. Debt written off: expense up X, trade receivables down X. Allowance increased: expense up X, allowance deduction up X. Goods taken for own use: purchases down X, drawings up X. Private bill paid by the business: expense down X, drawings up X. Capital equals opening capital plus capital introduced plus profit minus drawings.',
    caption: 'How each year-end adjustment changes the statement of profit or loss and the statement of financial position.' },
];
