// Figure for Edexcel IGCSE Accounting 4AC1, Correction of errors (3.3): the notes' correction patterns, split by whether suspense is needed.
import { C, svg } from '../style.mjs';
import { table, ft } from '../edexcel-igcse-accounting-helpers.mjs';

export const slug = 'edexcel-igcse-accounting-4ac1-correction-of-errors';
const W = 900;

function fig() {
  const o = [];
  const cols = [{ w: 150 }, { w: 310 }, { w: 360 }];
  let y = 100;
  const block = (head, color, rows) => {
    o.push(ft(40, y + 24, head, 820, { size: 20, weight: 700, fill: color }));
    const tb = table(40, y + 38, cols, [['Error', 'Example', 'Correction'], ...rows], { size: 15, rowH: 40, boldFirstCol: true, headFill: color === C.tealDark ? C.tealLight : C.cream, headInk: color });
    o.push(tb.svg);
    y += 38 + tb.height + 26;
  };
  block('Trial balance still agrees: no suspense', C.tealDark, [
    ['Omission', 'Credit sale of 300 not recorded', 'Dr customer 300, Cr sales 300'],
    ['Commission', 'Receipt from A. Ray 150 credited to A. Rae', 'Dr A. Rae 150, Cr A. Ray 150'],
    ['Principle', 'Van 9,000 debited to motor expenses', 'Dr motor vehicles 9,000, Cr motor expenses 9,000'],
    ['Original entry', 'Purchase 640 entered as 460 both sides', 'Dr purchases 180, Cr supplier 180'],
    ['Complete reversal', 'Cash sale 75 Dr sales, Cr cash', 'Dr cash 150, Cr sales 150'],
  ]);
  block('Trial balance disagrees: through suspense', C.olive, [
    ['Casting error', 'Sales day book overcast 200', 'Dr sales 200, Cr suspense 200'],
    ['Wrong amount', 'Wages 980 posted as 890 (bank correct)', 'Dr wages 90, Cr suspense 90'],
    ['Wrong side', 'Receipt 410 debited to customer', 'Dr suspense 820, Cr customer 820'],
    ['One side missing', 'Discount received 60 not posted', 'Dr suspense 60, Cr discount received 60'],
  ]);
  return svg(W, y, 'Correcting errors: with and without suspense', o.join('\n'));
}

export const figures = [
  { name: '01-correction-patterns', after: '## Does the error affect the trial balance?', svg: fig(),
    alt: 'Two tables of correction patterns. Errors that leave the trial balance agreeing need no suspense: omission of a credit sale of 300; commission, a receipt of 150 credited to A. Ray instead of A. Rae; principle, a van of 9,000 debited to motor expenses; original entry, a purchase of 640 entered as 460, corrected by 180; complete reversal, a cash sale of 75, corrected by 150 on each side. Errors that make the trial balance disagree go through suspense: a sales day book overcast by 200; wages of 980 posted as 890, corrected by 90; a receipt of 410 debited to a customer, corrected by 820; discount received of 60 not posted.',
    caption: 'Errors that leave the trial balance agreeing are corrected directly; the others go through suspense.' },
];
