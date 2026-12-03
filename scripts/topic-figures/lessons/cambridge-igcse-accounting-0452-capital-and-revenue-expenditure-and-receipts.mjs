// Figure for Cambridge IGCSE Accounting 0452, 4.1 Capital and revenue expenditure and receipts (from the revision notes).
import { Fig, grid, foot } from '../cambridge-igcse-accounting-helpers.mjs';
import { C } from '../style.mjs';

export const slug = 'cambridge-igcse-accounting-0452-capital-and-revenue-expenditure-and-receipts';

function fig() {
  const f = new Fig('Capital or revenue, and what a mistake does');
  f.add(grid(20, f.y, [{ w: 160, bold: true }, { w: 350 }, { w: 350 }], [
    ['Expenditure', 'Capital', 'Revenue'],
    ['What it is', 'Buying or improving non-current assets', 'Running the business day to day'],
    ['Benefit', 'Several accounting periods', 'The current period'],
    ['Examples', 'Purchase price, delivery, installation, testing, legal fees on premises, extensions', 'Repairs, maintenance, fuel, insurance, wages, training, redecoration, goods for resale'],
    ['Recorded in', 'Non-current asset account', 'Expense account'],
  ], { size: 16 }), 8);
  f.add(foot(24, f.y, 850, 'The improvement test: does it make the asset bigger, better or longer-lasting (capital), or keep it as it was (revenue)?', { weight: 700 }), 14);
  f.add(grid(20, f.y, [{ w: 400, bold: true }, { w: 230 }, { w: 230 }], [
    ['Incorrect treatment', 'Profit for the year', 'Non-current assets'],
    ['Capital expenditure treated as revenue', 'Understated', 'Understated'],
    ['Revenue expenditure treated as capital', 'Overstated', 'Overstated'],
  ], { size: 16, headFill: C.cream }), 8);
  f.add(foot(24, f.y, 850, 'Capital item of 5,000 expensed, depreciation 20%: profit and assets understated by 5,000 - 1,000 = 4,000.'), 0);
  return f.out();
}

export const figures = [
  { name: '01-capital-or-revenue', after: '## 1. Capital expenditure and revenue expenditure', svg: fig(),
    alt: 'Table comparing capital and revenue expenditure. Capital: buying or improving non-current assets, benefit over several accounting periods, examples include purchase price, delivery, installation, testing, legal fees on premises and extensions, recorded in a non-current asset account. Revenue: running the business day to day, benefit in the current period, examples include repairs, maintenance, fuel, insurance, wages, training, redecoration and goods for resale, recorded in an expense account. Improvement test: does it make the asset bigger, better or longer-lasting (capital), or keep it as it was (revenue)? Treating capital expenditure as revenue understates profit and non-current assets; treating revenue expenditure as capital overstates both. Example: a capital item of 5,000 expensed with depreciation at 20 percent understates profit and assets by 5,000 less 1,000, which is 4,000.',
    caption: 'Capital expenditure buys or improves assets; revenue expenditure runs the business. Mixing them up misstates profit and assets.' },
];
