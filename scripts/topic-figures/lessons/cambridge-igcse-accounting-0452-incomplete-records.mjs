// Figure for Cambridge IGCSE Accounting 0452, 5.6 Incomplete records: finding missing figures with ratios (from the revision notes' worked reminder).
import { Fig, steps, box } from '../cambridge-igcse-accounting-helpers.mjs';
import { C } from '../style.mjs';

export const slug = 'cambridge-igcse-accounting-0452-incomplete-records';

function fig() {
  const f = new Fig('Finding missing figures with ratios');
  f.add(box(20, f.y, 860, 'Given', ['Revenue 56,000; mark-up 40%; rate of inventory turnover 5 times; opening inventory 7,600.'], { fill: '#dce9e7', edge: C.tealDark }), 16);
  f.add(steps(20, f.y, 860, [
    { label: 'Cost of sales', text: 'revenue × 100 ÷ (100 + mark-up) = 56,000 × 100/140', val: '40,000' },
    { label: 'Average inventory', text: 'cost of sales ÷ rate of turnover = 40,000 ÷ 5', val: '8,000' },
    { label: 'Closing inventory', text: '2 × average - opening = 16,000 - 7,600', val: '8,400' },
    { label: 'Purchases', text: 'cost of sales + closing - opening = 40,000 + 8,400 - 7,600', val: '40,800', fill: C.cream, edge: C.olive },
  ]), 14);
  return f.out(10);
}

export const figures = [
  { name: '01-ratio-chain', after: '## Finding missing figures with ratios', svg: fig(),
    alt: 'A chain of calculations. Given: revenue 56,000, mark-up 40 percent, rate of inventory turnover 5 times, opening inventory 7,600. Cost of sales is revenue times 100 divided by 140, which is 40,000. Average inventory is cost of sales divided by 5, which is 8,000. Closing inventory is 2 times average inventory minus opening inventory, which is 16,000 minus 7,600, giving 8,400. Purchases are cost of sales plus closing inventory minus opening inventory, which is 40,000 plus 8,400 minus 7,600, giving 40,800.',
    caption: 'Work from revenue and mark-up to cost of sales, then average, closing inventory and purchases.' },
];
