// Figure for Cambridge IGCSE Accounting 0452, 4.5 Valuation of inventory: lower of cost and NRV, and error effects (from the revision notes).
import { Fig, grid, box } from '../cambridge-igcse-accounting-helpers.mjs';
import { C } from '../style.mjs';

export const slug = 'cambridge-igcse-accounting-0452-valuation-of-inventory';

function fig() {
  const f = new Fig('Lower of cost and net realisable value');
  f.add(box(20, f.y, 860, 'Worked reminder: 40 coats cost 55 each', [
    'They can be sold for 60 after alterations costing 9, and delivery costs 2 each.',
    'NRV = 60 - 9 - 2 = 49, lower than cost.',
    ['Value = 40 × 49 = 1,960. Write-down = 40 × 6 = 240.', { weight: 700 }],
  ], { fill: '#dce9e7', edge: C.tealDark }), 18);
  f.add(grid(20, f.y, [{ w: 220, bold: true }, { w: 150, align: 'middle' }, { w: 210, align: 'middle' }, { w: 150, align: 'middle' }, { w: 130, align: 'middle' }], [
    ['Error', 'Cost of sales', 'Gross profit and profit for the year', 'Inventory asset', 'Equity at year end'],
    ['Closing overstated', 'Down', 'Up', 'Up', 'Up'],
    ['Closing understated', 'Up', 'Down', 'Down', 'Down'],
    ['Opening overstated', 'Up', 'Down', 'No effect', 'No effect'],
    ['Opening understated', 'Down', 'Up', 'No effect', 'No effect'],
  ], { size: 15, headFill: C.cream }), 0);
  return f.out(16);
}

export const figures = [
  { name: '01-nrv-and-errors', after: '## The rule in one line', svg: fig(),
    alt: 'Worked reminder: 40 coats cost 55 each and can be sold for 60 after alterations costing 9, with delivery of 2 each. Net realisable value is 60 minus 9 minus 2, which is 49, lower than cost. Value is 40 times 49, which is 1,960, and the write-down is 40 times 6, which is 240. Table of error effects. Closing inventory overstated: cost of sales down, gross profit and profit up, inventory asset up, equity up. Closing understated: cost of sales up, profit down, inventory asset down, equity down. Opening overstated: cost of sales up, profit down, no effect on the asset or equity. Opening understated: cost of sales down, profit up, no effect on the asset or equity.',
    caption: 'Value inventory at the lower of cost and net realisable value; an error in inventory moves cost of sales and profit.' },
];
