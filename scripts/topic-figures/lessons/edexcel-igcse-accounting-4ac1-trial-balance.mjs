// Figure for Edexcel IGCSE Accounting 4AC1, Trial balance (3.1): DEAD CLIC columns, the missing-capital sum and the error-finding tests.
import { C, svg } from '../style.mjs';
import { rect } from '../shapes.mjs';
import { card, ft, table } from '../edexcel-igcse-accounting-helpers.mjs';

export const slug = 'edexcel-igcse-accounting-4ac1-trial-balance';
const W = 900;

function fig() {
  const o = [];
  o.push(card(40, 100, 400, 210, 'Debit column: DEAD', C.cream, C.olive));
  ['Expenses', 'Assets', 'Drawings'].forEach((s, i) => o.push(ft(70, 178 + i * 34, `• ${s}`, 340, { size: 20 })));
  o.push(ft(70, 290, 'Also discount allowed, carriage inwards', 360, { size: 15, fill: C.muted }));
  o.push(card(460, 100, 400, 210, 'Credit column: CLIC', C.tealLight, C.tealDark));
  ['Liabilities', 'Income', 'Capital'].forEach((s, i) => o.push(ft(490, 178 + i * 34, `• ${s}`, 340, { size: 20 })));
  o.push(ft(490, 290, 'Also provisions, discount received', 360, { size: 15, fill: C.muted }));
  // Missing capital
  o.push(rect(40, 330, 820, 96, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(ft(60, 366, 'One figure missing (often capital): it is the difference between the totals', 780, { size: 18, weight: 700 }));
  o.push(ft(60, 404, 'Debits 84,600 − credits other than capital 31,950 = capital 52,650', 780, { size: 20, fill: C.tealDark, weight: 700 }));
  // Tests
  const tb = table(40, 446, [{ w: 350 }, { w: 470 }], [
    ['Test on the difference', 'Suggests'],
    ['A balance equals the difference', 'That balance was omitted'],
    ['A balance equals half the difference', 'That balance is in the wrong column'],
    ['Difference divisible by 9', 'Transposed digits'],
  ], { size: 17, rowH: 42, boldFirstCol: true });
  o.push(tb.svg);
  o.push(ft(40, 446 + tb.height + 38, 'Worked check: debits 40,600, credits 41,500, difference 900; wages 900 missing from the debits fixes it.', 820, { size: 16, fill: C.muted }));
  return svg(W, 446 + tb.height + 66, 'Trial balance: columns and error tests', o.join('\n'));
}

export const figures = [
  { name: '01-columns-and-tests', after: '## Step 2: placing each balance', svg: fig(),
    alt: 'Trial balance summary. Debit column DEAD: expenses, assets, drawings. Credit column CLIC: liabilities, income, capital. A missing capital figure is found by difference: debits 84,600 less credits other than capital 31,950 gives capital of 52,650. Error tests: a balance equal to the difference was omitted; a balance equal to half the difference is in the wrong column; a difference divisible by 9 suggests transposed digits. Worked check: debits 40,600, credits 41,500, difference 900, fixed by adding wages of 900 to the debits.',
    caption: 'Which column each balance goes in, finding a missing capital figure, and reading the size of a difference.' },
];
