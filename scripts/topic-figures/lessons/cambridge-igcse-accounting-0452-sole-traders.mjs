// Figure for Cambridge IGCSE Accounting 0452, 5.1 Sole traders: where each adjustment goes (from the revision notes).
import { Fig, grid } from '../cambridge-igcse-accounting-helpers.mjs';

export const slug = 'cambridge-igcse-accounting-0452-sole-traders';

function fig() {
  const f = new Fig('Where each adjustment goes');
  f.add(grid(20, f.y, [{ w: 250, bold: true }, { w: 330 }, { w: 280 }], [
    ['Adjustment', 'Statement of profit or loss', 'Statement of financial position'],
    ['Straight-line depreciation', 'Expense: cost × %', 'Accumulated depreciation increases'],
    ['Reducing balance depreciation', 'Expense: (cost - accumulated depreciation) × %', 'Accumulated depreciation increases'],
    ['Revaluation method', 'Expense: opening value + additions - closing value', 'Closing valuation shown'],
    ['Accrued expense', 'Add to expense', 'Other payables'],
    ['Prepaid expense', 'Deduct from expense', 'Other receivables'],
    ['Accrued income', 'Add to income', 'Other receivables'],
    ['Income in advance', 'Deduct from income', 'Other payables'],
    ['Irrecoverable debt', 'Expense', 'Deduct from trade receivables'],
    ['Allowance change', 'Increase: expense; decrease: income', 'Deduct new allowance from receivables'],
    ['Goods taken by owner', 'Deduct from purchases (at cost)', 'Add to drawings'],
    ['Private expenses paid', 'Deduct from that expense', 'Add to drawings'],
  ], { size: 15 }), 0);
  return f.out(16);
}

export const figures = [
  { name: '01-adjustments', after: '## Why the two statements matter', svg: fig(),
    alt: 'Table of where each adjustment goes. Straight-line depreciation: expense of cost times percentage; accumulated depreciation increases. Reducing balance depreciation: expense of cost less accumulated depreciation times percentage; accumulated depreciation increases. Revaluation method: expense of opening value plus additions less closing value; closing valuation shown. Accrued expense: add to expense; other payables. Prepaid expense: deduct from expense; other receivables. Accrued income: add to income; other receivables. Income in advance: deduct from income; other payables. Irrecoverable debt: expense; deduct from trade receivables. Allowance change: an increase is an expense and a decrease is income; deduct the new allowance from receivables. Goods taken by the owner: deduct from purchases at cost; add to drawings. Private expenses paid: deduct from that expense; add to drawings.',
    caption: 'Each adjustment changes one line in the statement of profit or loss and one in the statement of financial position.' },
];
