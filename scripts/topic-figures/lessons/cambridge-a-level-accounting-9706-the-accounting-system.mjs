// Figures for Cambridge A Level Accounting 9706, 1.2 The accounting system.
// Numbers are the lesson's own (Amira's first month: bank 6,700, trial balance 12,900, assets 10,500).
import { C, svg, panel, t, arrow } from '../style.mjs';
import { line, rect, note } from '../shapes.mjs';

export const slug = 'cambridge-a-level-accounting-9706-the-accounting-system';
const W = 900;

// ---------- 1. From source document to trial balance ----------
function flow() {
  const o = [];
  const steps = [
    ['Source', 'documents', C.tealLight, C.tealDark],
    ['Books of', 'prime entry', C.cream, C.olive],
    ['Ledger', 'accounts', '#dfe9f6', C.blue],
    ['Trial', 'balance', '#f3d9c8', C.rust],
    ['Financial', 'statements', C.teal, C.tealDark],
  ];
  const bw = 140, gap = 25, x0 = 50;
  steps.forEach(([a, b, fill, edge], i) => {
    const x = x0 + i * (bw + gap);
    o.push(rect(x, 110, bw, 80, fill, edge, 3.5, 14));
    o.push(t(x + bw / 2, 145, a, { size: 18, weight: 700, anchor: 'middle' }));
    o.push(t(x + bw / 2, 169, b, { size: 18, weight: 700, anchor: 'middle' }));
    if (i < 4) o.push(arrow(x + bw + 3, 150, x + bw + gap - 3, 150, { w: 3 }));
  });
  // Amira's transactions sorted into books of prime entry
  o.push(arrow(x0 + 1 * (bw + gap) + bw / 2, 194, x0 + 1 * (bw + gap) + bw / 2, 232, { color: C.olive, marker: 'ahO', w: 3 }));
  o.push(t(450, 262, 'Amira’s eight March transactions are sorted into the books of prime entry', { size: 17, weight: 700, anchor: 'middle', fill: C.olive }));
  const cards = [
    ['Cash book', 'Items 1, 2, 5, 7, 8', 'capital, equipment, cash', 'sale, Lee paid, Kim pays', C.tealLight, C.tealDark],
    ['Sales journal', 'Item 4', 'credit sale to Kim', '1,800', C.cream, C.olive],
    ['Purchases journal', 'Item 3', 'credit purchase from Lee', '2,400', '#dfe9f6', C.blue],
    ['Purchases returns', 'Item 6', 'goods returned to Lee', '200', '#f3d9c8', C.rust],
  ];
  cards.forEach(([name, item, l1, l2, fill, edge], i) => {
    const x = 50 + i * 205, w = 190;
    o.push(rect(x, 285, w, 135, fill, edge, 3, 12));
    o.push(t(x + w / 2, 315, name, { size: 18, weight: 700, anchor: 'middle', fill: edge }));
    o.push(t(x + w / 2, 342, item, { size: 15, weight: 700, anchor: 'middle' }));
    o.push(t(x + w / 2, 370, l1, { size: 14, anchor: 'middle' }));
    o.push(t(x + w / 2, 392, l2, { size: 14, anchor: 'middle' }));
  });
  const n = note(50, 450, 800, [
    'Books of prime entry list similar transactions, so the ledger gets totals, not many entries.',
    'The cash book is both a book of prime entry and a ledger account.',
    ['Credit purchases of non-current assets would go in the general journal, not the purchases journal.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 450 + n.height + 40, 'From source document to trial balance', o.join('\n'));
}

// ---------- 2. Debit and credit ----------
function drCr() {
  const o = [];
  const cols = [
    ['DEBIT to increase', ['Assets', 'Expenses (including purchases)', 'Drawings'], C.tealLight, C.tealDark, 50],
    ['CREDIT to increase', ['Liabilities', 'Capital', 'Income (including sales)'], C.cream, C.olive, 470],
  ];
  cols.forEach(([head, items, fill, edge, x]) => {
    o.push(rect(x, 110, 380, 210, fill, edge, 3.5, 14));
    o.push(t(x + 190, 150, head, { size: 22, weight: 700, anchor: 'middle', fill: edge }));
    items.forEach((s, i) => o.push(t(x + 190, 202 + i * 44, s, { size: 19, anchor: 'middle' })));
  });
  o.push(t(450, 350, 'A decrease goes on the opposite side in each case.', { size: 16, anchor: 'middle', fill: C.muted, italic: true }));
  o.push(rect(50, 372, 800, 76, '#dfe9f6', C.blue, 3, 14));
  o.push(t(450, 402, 'Accounting equation:   assets = liabilities + capital', { size: 21, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(450, 432, 'In a period: assets = liabilities + opening capital + income − expenses − drawings', { size: 16, anchor: 'middle' }));
  const n = note(50, 478, 800, [
    'Duality: every transaction has two equal effects: a debit and a credit.',
    'Profit increases capital and drawings reduce it.',
    ['Because debits equal credits in every entry, the equation always stays in balance.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 478 + n.height + 40, 'Debit, credit and the accounting equation', o.join('\n'));
}

// ---------- 3. Bank account and trial balance ----------
function tb() {
  const o = [];
  // Bank T account
  o.push(panel(40, 100, 430, 350, '#ffffff', C.panelEdge));
  o.push(t(255, 134, 'Bank account', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(line(255, 148, 255, 410, C.ink, 2.5));
  o.push(line(52, 148, 458, 148, C.ink, 2.5));
  o.push(t(60, 172, 'Dr', { size: 14, weight: 700, fill: C.tealDark }));
  o.push(t(265, 172, 'Cr', { size: 14, weight: 700, fill: C.rust }));
  const dr = [['Capital', '10,000'], ['Sales', '900'], ['Kim', '1,000']];
  const cr = [['Equipment', '3,000'], ['Lee', '2,200'], ['Balance c/d', '6,700']];
  dr.forEach(([a, b], i) => { o.push(t(60, 208 + i * 36, a, { size: 17 })); o.push(t(238, 208 + i * 36, b, { size: 17, anchor: 'end' })); });
  cr.forEach(([a, b], i) => { o.push(t(268, 208 + i * 36, a, { size: 17, weight: i === 2 ? 700 : 400 })); o.push(t(450, 208 + i * 36, b, { size: 17, anchor: 'end', weight: i === 2 ? 700 : 400 })); });
  o.push(line(52, 318, 458, 318, C.ink, 2));
  o.push(t(238, 346, '11,900', { size: 18, weight: 700, anchor: 'end' }));
  o.push(t(450, 346, '11,900', { size: 18, weight: 700, anchor: 'end' }));
  o.push(t(60, 394, 'Balance b/d', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(t(238, 394, '6,700', { size: 17, weight: 700, anchor: 'end', fill: C.tealDark }));
  // Trial balance
  o.push(panel(490, 100, 370, 350, '#ffffff', C.panelEdge));
  o.push(t(675, 134, 'Trial balance, 31 March', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(t(740, 170, 'Debit', { size: 15, weight: 700, anchor: 'end', fill: C.tealDark }));
  o.push(t(835, 170, 'Credit', { size: 15, weight: 700, anchor: 'end', fill: C.rust }));
  const rows = [['Bank', '6,700', ''], ['Equipment', '3,000', ''], ['Purchases', '2,400', ''], ['Kim', '800', ''], ['Capital', '', '10,000'], ['Sales', '', '2,700'], ['Purchases returns', '', '200']];
  rows.forEach(([a, d, c], i) => {
    const y = 200 + i * 30;
    o.push(t(505, y, a, { size: 16 }));
    if (d) o.push(t(740, y, d, { size: 16, anchor: 'end' }));
    if (c) o.push(t(835, y, c, { size: 16, anchor: 'end' }));
  });
  o.push(line(505, 394, 845, 394, C.ink, 2));
  o.push(t(505, 420, 'Total', { size: 17, weight: 700 }));
  o.push(t(740, 420, '12,900', { size: 17, weight: 700, anchor: 'end', fill: C.tealDark }));
  o.push(t(835, 420, '12,900', { size: 17, weight: 700, anchor: 'end', fill: C.rust }));
  o.push(arrow(470, 260, 490, 260, { w: 3 }));
  const n = note(50, 485, 800, [
    'The bank balance 6,700 carries into the trial balance; debits and credits both total 12,900.',
    'Equation check: assets 6,700 + 3,000 + 800 = 10,500; capital 10,000 + 2,700 + 200 − 2,400 = 10,500.',
    ['An agreeing trial balance checks the arithmetic; it does not prove the records are correct.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 485 + n.height + 40, 'Amira’s bank account and trial balance', o.join('\n'));
}

export const figures = [
  { name: '01-source-to-trial-balance', after: '## From source document to trial balance', svg: flow(),
    alt: 'Flow from source documents to books of prime entry, ledger accounts, trial balance and financial statements. Amira’s transactions are sorted into the cash book (items 1, 2, 5, 7 and 8), the sales journal (item 4, 1,800), the purchases journal (item 3, 2,400) and the purchases returns journal (item 6, 200).',
    caption: 'Transactions pass through books of prime entry before reaching the ledger.' },
  { name: '02-debit-credit-equation', after: '## Double entry and the accounting equation', svg: drCr(),
    alt: 'Two panels: assets, expenses and drawings are increased by a debit; liabilities, capital and income are increased by a credit. Below, the accounting equation: assets equal liabilities plus capital, and in a period assets equal liabilities plus opening capital plus income less expenses less drawings.',
    caption: 'Which side increases which account, and the equation that always balances.' },
  { name: '03-bank-and-trial-balance', after: '## Worked example: Amira\'s first month', svg: tb(),
    alt: 'Amira’s bank account balanced at 6,700 and her trial balance at 31 March, with debits of 6,700, 3,000, 2,400 and 800 and credits of 10,000, 2,700 and 200, each side totalling 12,900.',
    caption: 'The trial balance totals agree at 12,900.' },
];
