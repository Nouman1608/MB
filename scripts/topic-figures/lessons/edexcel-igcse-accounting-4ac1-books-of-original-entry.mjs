// Figure for Edexcel IGCSE Accounting 4AC1, Books of original entry (2.2): the notes' "which book?" decision table.
import { C, svg, arrow } from '../style.mjs';
import { rect } from '../shapes.mjs';
import { ft } from '../edexcel-igcse-accounting-helpers.mjs';

export const slug = 'edexcel-igcse-accounting-4ac1-books-of-original-entry';
const W = 900;

function fig() {
  const o = [];
  const rows = [
    [['Credit sale of goods'], 'Sales day book', C.tealLight],
    [['Credit purchase of goods for resale'], 'Purchases day book', C.tealLight],
    [['Goods returned by a customer'], 'Sales returns book', C.tealLight],
    [['Goods returned to a supplier'], 'Purchases returns book', C.tealLight],
    [['Any cash or bank receipt or payment'], 'Cash book', C.cream],
    [['Small cash expense from the float'], 'Petty cash book', C.cream],
    [['Non-current asset on credit, opening entries,', 'goods taken by owner, write-offs, corrections'], 'Journal', '#f3d9c8'],
  ];
  o.push(ft(40, 120, 'Transaction', 0, { size: 17, weight: 700, fill: C.muted }));
  o.push(ft(560, 120, 'First recorded in', 0, { size: 17, weight: 700, fill: C.muted }));
  rows.forEach(([tx, book, fill], i) => {
    const y = 136 + i * 62;
    o.push(rect(40, y, 470, 52, '#ffffff', C.panelEdge, 2.5, 10));
    tx.forEach((s, k) => o.push(ft(56, y + (tx.length === 1 ? 33 : 22 + k * 20), s, 440, { size: tx.length === 1 ? 18 : 16 })));
    o.push(arrow(518, y + 26, 552, y + 26, { w: 3 }));
    o.push(rect(560, y, 300, 52, fill, C.ink, 2.5, 10));
    o.push(ft(710, y + 33, book, 280, { size: 19, weight: 700, anchor: 'middle' }));
  });
  o.push(ft(40, 136 + 7 * 62 + 22, 'Day books hold credit transactions only; cash sales and purchases go straight to the cash book.', 830, { size: 15, fill: C.muted }));
  return svg(W, 136 + 7 * 62 + 50, 'Which book of original entry?', o.join('\n'));
}

export const figures = [
  { name: '01-which-book', after: '## Choosing the right book', svg: fig(),
    alt: 'Decision chart for books of original entry. Credit sale of goods goes to the sales day book. Credit purchase of goods for resale goes to the purchases day book. Goods returned by a customer go to the sales returns book. Goods returned to a supplier go to the purchases returns book. Any cash or bank receipt or payment goes to the cash book. A small cash expense from the float goes to the petty cash book. A non-current asset on credit, opening entries, goods taken by the owner, write-offs and corrections go to the journal.',
    caption: 'Match each transaction to the book where it is first recorded.' },
];
