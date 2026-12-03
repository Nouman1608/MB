// Figure for Cambridge IGCSE Accounting 0452, 6.5 Limitations of accounting statements: the three factors with quick figures (from the revision notes).
import { Fig, grid, box } from '../cambridge-igcse-accounting-helpers.mjs';
import { C } from '../style.mjs';

export const slug = 'cambridge-igcse-accounting-0452-limitations-of-accounting-statements';

function fig() {
  const f = new Fig('Three limitations, with figures');
  f.add(box(20, f.y, 860, '1. Historic cost', [
    'A van cost 30,000 three years ago. Straight line at 20% of cost is 6,000 a year, so net book value is 30,000 - 3 × 6,000 = 12,000.',
    'A similar used van sells for 17,000 and a new one costs 38,000. The statement shows 12,000.',
  ], { fill: '#dce9e7', edge: C.tealDark }), 16);
  f.add(box(20, f.y, 860, '2. Application of accounting policies', [
    'Equipment costs 20,000. Straight line at 10% gives depreciation of 2,000 in year 1; reducing balance at 25% gives 5,000.',
    ['Profit differs by 3,000 with no difference in trading.', { weight: 700 }],
  ], { fill: C.cream, edge: C.olive, headFill: C.olive }), 16);
  f.add(grid(20, f.y, [{ w: 250, bold: true }, { w: 610 }], [
    ['3. Non-financial aspect', 'Effect not shown in the statements'],
    ['Skill of the workforce', 'Quality, productivity and service; only wages appear'],
    ['Location of the business', 'Passing trade, access, transport costs; only rent or cost of premises appears'],
    ['Economic climate', 'Recession, interest rates, rising prices affect future sales and costs'],
  ], { size: 16 }), 0);
  return f.out(16);
}

export const figures = [
  { name: '01-three-limitations', after: '## Why accurate statements can still mislead', svg: fig(),
    alt: 'Three limitations of accounting statements. Historic cost: a van cost 30,000 three years ago; straight line at 20 percent of cost is 6,000 a year, so net book value is 30,000 minus 3 times 6,000, which is 12,000; a similar used van sells for 17,000 and a new one costs 38,000, but the statement shows 12,000. Application of accounting policies: equipment costing 20,000 gives depreciation of 2,000 in year 1 by straight line at 10 percent and 5,000 by reducing balance at 25 percent, so profit differs by 3,000 with no difference in trading. Non-financial aspects: skill of the workforce (only wages appear), location of the business (only rent or cost of premises appears) and economic climate (recession, interest rates and rising prices affect future sales and costs) are not shown.',
    caption: 'Statements show past transactions at original cost, using chosen methods, and only what can be measured in money.' },
];
