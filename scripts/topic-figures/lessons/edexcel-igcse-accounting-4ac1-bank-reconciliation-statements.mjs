// Figure for Edexcel IGCSE Accounting 4AC1, Bank reconciliation statements (3.4): the notes' layout and the two mini-checks.
import { C, svg } from '../style.mjs';
import { rect } from '../shapes.mjs';
import { card, ft } from '../edexcel-igcse-accounting-helpers.mjs';

export const slug = 'edexcel-igcse-accounting-4ac1-bank-reconciliation-statements';
const W = 900;

function fig() {
  const o = [];
  const col = (x, head, fill, edge, rows, ans) => {
    o.push(card(x, 100, 400, 300, head, fill, edge, { size: 19 }));
    rows.forEach(([a, b, strong], i) => {
      const y = 150 + i * 54;
      o.push(rect(x + 20, y, 360, 44, '#ffffff', C.panelEdge, 2, 8));
      o.push(ft(x + 34, y + 29, a, 250, { size: 17, weight: strong ? 700 : 400 }));
      o.push(ft(x + 366, y + 29, b, 0, { size: 18, weight: 700, anchor: 'end' }));
    });
    o.push(rect(x + 20, 150 + rows.length * 54 + 8, 360, 48, ans[2], edge, 3, 10));
    o.push(ft(x + 34, 150 + rows.length * 54 + 40, ans[0], 250, { size: 17, weight: 700 }));
    o.push(ft(x + 366, 150 + rows.length * 54 + 40, ans[1], 0, { size: 20, weight: 700, anchor: 'end' }));
  };
  col(40, 'Balance in funds', C.tealLight, C.tealDark,
    [['Updated cash book', '3,140', true], ['Add unpresented cheques', '860'], ['Less uncredited lodgement', '(1,200)']],
    ['Bank statement', '2,800', C.cream]);
  col(460, 'Overdraft', C.cream, C.olive,
    [['Updated cash book', '(900)', true], ['Add unpresented cheques', '400'], ['Less uncredited lodgement', '(650)']],
    ['Bank statement', '(1,150)', '#ffffff']);
  o.push(ft(40, 436, 'Items that go on the statement: unpresented cheques, uncredited lodgements, bank errors.', 820, { size: 16, fill: C.muted }));
  o.push(ft(40, 462, 'Update the cash book first: bank charges, direct debits, credit transfers, dishonoured cheques.', 820, { size: 16, fill: C.muted }));
  return svg(W, 496, 'Reconciling the cash book to the bank statement', o.join('\n'));
}

export const figures = [
  { name: '01-reconciliation-layout', after: '## The process', svg: fig(),
    alt: 'Two bank reconciliation checks. Balance in funds: updated cash book 3,140, add unpresented cheques 860, less uncredited lodgement 1,200, gives a bank statement balance of 2,800. Overdraft: updated cash book overdraft of 900, add unpresented cheques 400, less uncredited lodgement 650, gives a bank statement overdraft of 1,150. Unpresented cheques, uncredited lodgements and bank errors go on the statement; bank charges, direct debits, credit transfers and dishonoured cheques update the cash book first.',
    caption: 'Start from the updated cash book, adjust for timing items, and arrive at the bank statement balance.' },
];
