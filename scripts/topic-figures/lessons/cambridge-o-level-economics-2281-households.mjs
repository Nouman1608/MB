// Figure for Cambridge O Level Economics 2281, Households (3.2): one interest rate rise, two households.
// Numbers are printed in both the study guide and the revision notes ($60,000 debt, $20,000 deposit, 4% to 6%).
import { C, svg, t, arrow, rect, lbox, BLUE, ORANGE, W } from './_cambridge-o-level-economics-helpers.mjs';

export const slug = 'cambridge-o-level-economics-2281-households';

function households() {
  const o = [];
  o.push(rect(250, 96, 400, 52, C.cream, C.olive, 3.5, 26), t(450, 130, 'Interest rates rise from 4% to 6%', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(arrow(380, 150, 220, 192, { w: 3.5 }), arrow(520, 150, 680, 192, { w: 3.5 }));
  o.push(lbox(40, 196, 400, 190, 'Borrower', ['Variable-rate debt of $60,000', 'At 4%: $200 a month', 'At 6%: $300 a month', 'Repayments rise, so less is left', 'to spend'], { fill: ORANGE, edge: C.rust, size: 17 }));
  o.push(lbox(460, 196, 400, 190, 'Saver', ['Savings of $20,000', 'At 4%: $800 a year', 'At 6%: $1,200 a year', 'More interest income, which', 'the saver may spend'], { fill: C.tealLight, edge: C.tealDark, size: 17 }));
  o.push(rect(160, 400, 580, 42, '#ffffff', C.ink, 3, 21), t(450, 428, 'The change moves income from borrowers to savers', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(450, 480, 'Two more influences on spending, saving and borrowing', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(lbox(40, 496, 400, 112, 'Income', ['Higher income means more spending and', 'saving; the share saved usually rises'], { fill: BLUE, edge: C.blue, size: 16 }));
  o.push(lbox(460, 496, 400, 112, 'Confidence', ['Low confidence means precautionary', 'saving and delayed big purchases'], { fill: C.cream, edge: C.olive, size: 16 }));
  return svg(W, 640, 'Households: one interest rate rise, two households', o.join('\n'));
}

export const figures = [
  { name: '01-interest-rate-rise', after: '### Worked example 1: one rise, two households', svg: households(),
    alt: 'When interest rates rise from 4 percent to 6 percent, a borrower with a variable-rate debt of 60,000 dollars pays 200 dollars a month at 4 percent and 300 dollars a month at 6 percent, leaving less to spend. A saver with 20,000 dollars earns 800 dollars a year at 4 percent and 1,200 dollars a year at 6 percent. The change moves income from borrowers to savers. Income and confidence are two other influences.',
    caption: 'A rise in interest rates hurts borrowers and helps savers.' },
];
