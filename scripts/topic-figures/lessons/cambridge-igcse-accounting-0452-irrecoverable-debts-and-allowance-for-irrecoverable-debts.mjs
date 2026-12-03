// Figure for Cambridge IGCSE Accounting 0452, 4.4 Irrecoverable debts and allowance: the allowance in four steps (from the revision notes' worked reminder).
import { Fig, steps, box } from '../cambridge-igcse-accounting-helpers.mjs';
import { C } from '../style.mjs';

export const slug = 'cambridge-igcse-accounting-0452-irrecoverable-debts-and-allowance-for-irrecoverable-debts';

function fig() {
  const f = new Fig('The allowance for irrecoverable debts in steps');
  f.add(box(20, f.y, 860, 'Given', ['Trade receivables 25,500 include a debt of 500 to be written off. Allowance 2%. Existing allowance 420.'], { fill: '#dce9e7', edge: C.tealDark }), 16);
  f.add(steps(20, f.y, 860, [
    { label: '1. Remaining trade receivables', text: 'Write off the known debt first: 25,500 - 500', val: '25,000' },
    { label: '2. New allowance', text: '2% × 25,000', val: '500' },
    { label: '3. Change in allowance', text: '500 - 420: an increase, so an expense', val: '80' },
    { label: '4. Statement of financial position', text: 'Deduct the whole new allowance: 25,000 - 500', val: '24,500' },
    { label: 'Total charge to profit', text: '500 written off + 80 increase in allowance', val: '580', fill: C.cream, edge: C.olive },
  ]), 14);
  return f.out(10);
}

export const figures = [
  { name: '01-allowance-steps', after: '## Worked example 3: the allowance over three years', svg: fig(),
    alt: 'The allowance for irrecoverable debts in steps. Given: trade receivables of 25,500 include a debt of 500 to be written off; the allowance is 2 percent; the existing allowance is 420. Step 1: remaining trade receivables are 25,500 minus 500, which is 25,000. Step 2: the new allowance is 2 percent of 25,000, which is 500. Step 3: the change is 500 minus 420, an increase of 80, which is an expense. Step 4: in the statement of financial position, deduct the whole new allowance: 25,000 minus 500 gives 24,500. The total charge to profit is 500 written off plus the 80 increase, which is 580.',
    caption: 'Write off known debts, apply the percentage to what remains, then charge only the change in the allowance.' },
];
