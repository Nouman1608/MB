// Figure for Cambridge IGCSE Accounting 0452, 4.2 Depreciation and disposal: the formulas and the four-line disposal (from the revision notes).
import { Fig, grid, hflow, box } from '../cambridge-igcse-accounting-helpers.mjs';
import { C } from '../style.mjs';

export const slug = 'cambridge-igcse-accounting-0452-accounting-for-depreciation-and-disposal-of-non-current';

function fig() {
  const f = new Fig('Depreciation formulas and disposal');
  f.add(grid(20, f.y, [{ w: 190, bold: true }, { w: 410 }, { w: 260 }], [
    ['Method', 'Formula', 'Charge pattern'],
    ['Straight-line', '(Cost - residual value) / useful life, or a % of cost', 'Same each full year'],
    ['Reducing balance', '% x net book value at the start of the year', 'Falls each year'],
    ['Revaluation', 'Opening valuation + purchases - closing valuation', 'Varies'],
  ], { size: 16 }), 18);
  f.add(hflow(20, f.y, 860, [
    { head: '1. Accumulated depreciation', text: 'On the asset sold, to the date of sale.' },
    { head: '2. Net book value', text: 'Cost - accumulated depreciation.' },
    { head: '3. Compare with proceeds', text: 'Proceeds against net book value.' },
  ]), 14);
  const a = box(20, f.y, 420, 'Proceeds above net book value', ['Profit on disposal: other income.', 'Debit Disposal, credit Statement of profit or loss.'], { fill: '#dce9e7', edge: C.tealDark });
  const b = box(460, f.y, 420, 'Proceeds below net book value', ['Loss on disposal: an expense.', 'Debit Statement of profit or loss, credit Disposal.'], { fill: C.cream, edge: C.olive, headFill: C.olive });
  const h = Math.max(a.h, b.h);
  f.raw(a.svg + b.svg, h, 0);
  return f.out(16);
}

export const figures = [
  { name: '01-formulas-and-disposal', after: '## 4. Worked example: a sale at a profit, in the journal and the ledger', svg: fig(),
    alt: 'Depreciation formulas: straight-line is cost minus residual value divided by useful life, or a percentage of cost, the same each full year; reducing balance is a percentage of the net book value at the start of the year, falling each year; revaluation is opening valuation plus purchases minus closing valuation, varying. Disposal in three steps: accumulated depreciation to the date of sale, net book value is cost minus accumulated depreciation, then compare with proceeds. Proceeds above net book value give a profit on disposal (other income): debit Disposal, credit Statement of profit or loss. Proceeds below give a loss (an expense): debit Statement of profit or loss, credit Disposal.',
    caption: 'Pick the formula, then compare the proceeds of a sale with the net book value.' },
];
