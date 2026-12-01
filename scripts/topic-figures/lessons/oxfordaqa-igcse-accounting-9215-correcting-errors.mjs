// Figure for OxfordAQA International GCSE Accounting 9215, Correcting errors (3.2).
// Content is the lesson's suspense account rule and its Ashdown trial balance (112,630 / 111,770), plus the notes' 58,240 / 58,540 reminder.
import { C, svg, t, arrow } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-accounting-9215-correcting-errors';
const W = 900;

function suspense() {
  const o = [];
  const card = (x, head, fill, edge, higher, ex1, ex2, result, resultFill) => {
    o.push(rect(x, 112, 400, 300, fill, edge, 3.5, 16));
    o.push(t(x + 200, 154, head, { size: 22, weight: 700, anchor: 'middle', fill: edge }));
    o.push(t(x + 200, 196, higher, { size: 18, anchor: 'middle' }));
    o.push(arrow(x + 200, 214, x + 200, 258, { w: 3.5 }));
    o.push(rect(x + 20, 266, 360, 54, resultFill, edge, 3, 12));
    o.push(t(x + 200, 302, result, { size: 20, weight: 700, anchor: 'middle', fill: edge }));
    o.push(t(x + 200, 356, ex1, { size: 16, anchor: 'middle', fill: C.muted }));
    o.push(t(x + 200, 380, ex2, { size: 16, weight: 700, anchor: 'middle' }));
  };
  card(40, 'Debit total is higher', C.tealLight, C.tealDark, 'Debits exceed credits', 'Debits 112,630; credits 111,770', 'Difference 860: suspense credit 860', 'Suspense opens as a CREDIT', '#ffffff');
  card(460, 'Credit total is higher', C.cream, C.olive, 'Credits exceed debits', 'Debits 58,240; credits 58,540', 'Difference 300: suspense debit 300', 'Suspense opens as a DEBIT', '#ffffff');
  const n = note(40, 440, 820, [
    'Correct each error through the suspense account until its balance is nil.',
    'A balance left over means an error is still undiscovered.',
    ['Not every error goes through suspense: commission, principle, omission, original entry,', { fill: C.rust }],
    ['complete reversal and compensating errors do not affect the trial balance.', { fill: C.rust }],
  ]);
  o.push(n.svg);
  return svg(W, 440 + n.height + 30, 'Opening a suspense account', o.join('\n'));
}

export const figures = [
  { name: '01-suspense-opens', after: '## The suspense account from start to finish', svg: suspense(),
    alt: 'Two cards showing how a suspense account opens. If the debit total of the trial balance is higher, for example debits 112,630 and credits 111,770, suspense opens as a credit of 860. If the credit total is higher, for example debits 58,240 and credits 58,540, suspense opens as a debit of 300. Errors are corrected through suspense until the balance is nil.',
    caption: 'Suspense opens on the side that makes the trial balance agree.' },
];
