// Figure for Cambridge IGCSE Accounting 0452, 6.3 Inter-business comparison: the four steps and the factors (from the revision notes).
import { Fig, grid, hflow, foot } from '../cambridge-igcse-accounting-helpers.mjs';
import { C } from '../style.mjs';

export const slug = 'cambridge-igcse-accounting-0452-inter-business-comparison';

function fig() {
  const f = new Fig('Comparing two businesses');
  f.add(hflow(20, f.y, 860, [
    { head: '1. Calculate', text: 'The same ratio for both, using the syllabus formulas.' },
    { head: '2. Compare', text: 'Which is higher, and by how much.' },
    { head: '3. Explain', text: 'Use a factor from the case.' },
    { head: '4. Qualify', text: 'State a problem, then give a judgement.', fill: C.cream, edge: C.olive },
  ], { size: 15 }), 20);
  f.add(grid(20, f.y, [{ w: 200, bold: true }, { w: 400 }, { w: 260 }], [
    ['Factor', 'What to say', 'Ratio it moves'],
    ['Type of goods or service', 'Perishable or everyday goods sell quickly at low margins', 'Gross profit margin; inventory turnover'],
    ['Pricing policy', 'Discount pricing lifts volume but cuts margin', 'Gross profit margin; profit margin'],
    ['Size and buying power', 'Bulk discounts lower cost of sales; suppliers may allow longer credit', 'Gross profit margin; trade payables days'],
    ['Location', 'City-centre rent and wages raise expenses', 'Profit margin'],
    ['Cash or credit sales', 'Credit customers create trade receivables', 'Trade receivables days; acid test'],
    ['Method of finance', 'A loan adds interest and adds to capital employed', 'ROCE; profit for the year'],
    ['Owned or rented premises', 'Rent is an expense; owned premises add to capital employed', 'Profit margin; ROCE'],
    ['Age of non-current assets', 'Old assets have low book values and little depreciation', 'ROCE; profit margin'],
    ['Accounting policies', 'Depreciation method, inventory valuation, allowance for irrecoverable debts', 'Profit margin; ROCE; current ratio'],
  ], { size: 15 }), 8);
  f.add(foot(24, f.y, 850, 'Two cafés, each with revenue of 200,000: Café B pays rent of 18,000, so its profit margin is 18,000 ÷ 200,000 × 100 = 9 percentage points lower.'), 0);
  return f.out();
}

export const figures = [
  { name: '01-factors-and-steps', after: '## Factors that may affect the ratios of two businesses', svg: fig(),
    alt: 'Four steps for comparing two businesses: calculate the same ratio for both using the syllabus formulas, compare which is higher and by how much, explain the gap with a factor from the case, and qualify by stating a problem and giving a judgement. A table lists nine factors, what to say and the ratios each moves: type of goods or service moves gross profit margin and inventory turnover; pricing policy moves gross profit margin and profit margin; size and buying power moves gross profit margin and trade payables days; location moves profit margin; cash or credit sales moves trade receivables days and the acid test; method of finance moves ROCE and profit for the year; owned or rented premises moves profit margin and ROCE; age of non-current assets moves ROCE and profit margin; accounting policies move profit margin, ROCE and the current ratio. Example: two cafés each with revenue of 200,000; Café B pays rent of 18,000, so its profit margin is 9 percentage points lower.',
    caption: 'Calculate, compare, explain with a factor, then qualify with a problem and a judgement.' },
];
