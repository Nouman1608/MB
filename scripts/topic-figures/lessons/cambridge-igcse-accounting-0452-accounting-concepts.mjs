// Figure for Cambridge IGCSE Accounting 0452, 7.1 Accounting concepts: effects to remember (from the revision notes).
import { Fig, grid, foot } from '../cambridge-igcse-accounting-helpers.mjs';

export const slug = 'cambridge-igcse-accounting-0452-accounting-concepts';

function fig() {
  const f = new Fig('Which concept, and what changes');
  const g = grid(20, f.y, [{ w: 290 }, { w: 150, bold: true }, { w: 160 }, { w: 260 }], [
    ['Situation', 'Concept', 'Profit', 'Statement of financial position'],
    ['Private expense charged to the business', 'Business entity', 'Increase when corrected', 'Drawings up, capital down'],
    ['Expense owing at year end', 'Matching', 'Decrease', 'Other payables (accrual)'],
    ['Expense paid in advance', 'Matching', 'Increase', 'Other receivables (prepayment)'],
    ['Income received in advance', 'Matching / realisation', 'Decrease', 'Other payables'],
    ['Inventory net realisable value below cost', 'Prudence', 'Decrease', 'Inventory down'],
    ['Goods ordered but not delivered, recorded as sales', 'Realisation', 'Decrease', 'Trade receivables down'],
    ['Small item capitalised against policy', 'Materiality', 'Decrease', 'Non-current assets down'],
    ['Market value of premises rises', 'Historic cost', 'No change', 'No change'],
  ], { size: 16 });
  f.add(g, 12).add(foot(24, f.y, 850, 'Always apply the concept to the case and state the effect on the figures.'), 0);
  return f.out();
}

export const figures = [
  { name: '01-concept-effects', after: '## Telling look-alike concepts apart', svg: fig(),
    alt: 'Table of eight situations, the accounting concept involved and the effect on profit and on the statement of financial position. A private expense charged to the business is business entity: profit increases when corrected, drawings up and capital down. An expense owing at year end is matching: profit decreases, other payables. An expense paid in advance is matching: profit increases, other receivables. Income received in advance is matching or realisation: profit decreases, other payables. Inventory net realisable value below cost is prudence: profit decreases, inventory down. Goods ordered but not delivered recorded as sales is realisation: profit decreases, trade receivables down. A small item capitalised against policy is materiality: profit decreases, non-current assets down. A rise in the market value of premises is historic cost: no change.',
    caption: 'Match the situation to the concept, then state what changes in profit and in the statement of financial position.' },
];
