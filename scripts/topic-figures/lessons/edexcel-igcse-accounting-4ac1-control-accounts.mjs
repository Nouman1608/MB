// Figure for Edexcel IGCSE Accounting 4AC1, Control accounts (3.2): the notes' receivables control account mini-check as a T-account.
import { C, svg } from '../style.mjs';
import { rect } from '../shapes.mjs';
import { tAccount, ft } from '../edexcel-igcse-accounting-helpers.mjs';

export const slug = 'edexcel-igcse-accounting-4ac1-control-accounts';
const W = 900;

function fig() {
  const o = [];
  const ta = tAccount(40, 100, 820, 'Trade receivables control account',
    [['Opening debit balances', '12,000'], ['Credit sales (sales day book)', '45,500']],
    [['Receipts from customers (cash book)', '41,300'], ['Discount allowed (cash book)', '600'], ['Returns inwards (returns book)', '900'], ['Contra (journal)', '350'], ['Closing debit balances c/d', '14,350']],
    '57,500', { size: 17, rowH: 36, cdIndexR: 4 });
  o.push(ta.svg);
  const y = 100 + ta.height + 24;
  o.push(rect(40, y, 820, 96, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(ft(60, y + 30, 'Debits 12,000 + 45,500 = 57,500', 780, { size: 18 }));
  o.push(ft(60, y + 58, 'Credits before the balance: 41,300 + 600 + 900 + 350 = 43,150', 780, { size: 18 }));
  o.push(ft(60, y + 86, 'Closing balance: 57,500 − 43,150 = 14,350 debit (the balancing figure)', 780, { size: 18, weight: 700, fill: C.tealDark }));
  return svg(W, y + 96 + 28, 'Building a control account from the books', o.join('\n'));
}

export const figures = [
  { name: '01-receivables-control', after: '## Sorting the information', svg: fig(),
    alt: 'Trade receivables control account. Debit side: opening debit balances 12,000 and credit sales from the sales day book 45,500, total 57,500. Credit side: receipts from customers 41,300, discount allowed 600, returns inwards 900, contra 350, and closing debit balances carried down 14,350 as the balancing figure, total 57,500.',
    caption: 'Totals from the books go into the control account; the closing balance is the balancing figure.' },
];
