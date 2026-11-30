// Figures for Edexcel A Level Accounting YAC11, Trial balance.
// Numbers are the lesson's own (Corrin Print bank account, Harlow Cycle Repairs trial balance).
import { C, svg, panel, t, arrow } from '../style.mjs';
import { line, rect, note } from '../shapes.mjs';

export const slug = 'edexcel-a-level-accounting-yac11-trial-balance';
const W = 900;
const wrap = (s, n) => { const L = []; let c = ''; for (const x of s.split(' ')) { if ((c + ' ' + x).trim().length > n) { L.push(c); c = x; } else c = (c + ' ' + x).trim(); } if (c) L.push(c); return L; };
const lines = (x, y, arr, o = {}, lh = 20) => arr.map((s, i) => t(x, y + i * lh, s, o)).join('');

// A ledger T account with an optional balance b/d row on the credit side. Returns { svg, height }.
function tacc(x, y, w, title, dr, cr, total, bd, size = 15) {
  const o = [];
  const half = w / 2, n = Math.max(dr.length, cr.length);
  const h = 96 + n * 30 + 56 + (bd ? 34 : 0);
  o.push(panel(x, y, w, h, '#ffffff', C.panelEdge));
  o.push(t(x + w / 2, y + 32, title, { size: 18, weight: 700, anchor: 'middle' }));
  o.push(line(x + 12, y + 48, x + w - 12, y + 48, C.ink, 2.5));
  o.push(line(x + half, y + 48, x + half, y + h - 14, C.ink, 2.5));
  o.push(t(x + 16, y + 70, 'Dr', { size: 13, weight: 700, fill: C.tealDark }));
  o.push(t(x + half + 16, y + 70, 'Cr', { size: 13, weight: 700, fill: C.rust }));
  dr.forEach(([a, b], i) => { o.push(t(x + 16, y + 98 + i * 30, a, { size })); o.push(t(x + half - 14, y + 98 + i * 30, b, { size, anchor: 'end' })); });
  cr.forEach(([a, b], i) => { o.push(t(x + half + 16, y + 98 + i * 30, a, { size })); o.push(t(x + w - 14, y + 98 + i * 30, b, { size, anchor: 'end' })); });
  const yl = y + 98 + n * 30 - 12;
  o.push(line(x + 12, yl, x + w - 12, yl, C.ink, 2));
  o.push(t(x + half - 14, yl + 28, total, { size: 17, weight: 700, anchor: 'end' }));
  o.push(t(x + w - 14, yl + 28, total, { size: 17, weight: 700, anchor: 'end' }));
  if (bd) {
    o.push(t(x + half + 16, yl + 60, bd[0], { size, weight: 700, fill: C.rust }));
    o.push(t(x + w - 14, yl + 60, bd[1], { size, weight: 700, anchor: 'end', fill: C.rust }));
  }
  return { svg: o.join(''), height: h, yBd: yl + 60 };
}

// ---------- 1. Bank account to column ----------
function bank() {
  const o = [];
  const ta = tacc(40, 100, 540, 'Bank account of Corrin Print, March 2026',
    [['Balance b/d', '2,640'], ['Trade receivables', '6,310'], ['Revenue (cash sales)', '1,420'], ['Balance c/d', '670']],
    [['Trade payables', '4,980'], ['Wages', '3,750'], ['Drawings', '900'], ['Rent', '1,410']], '11,040', ['Balance b/d', '670'], 15);
  o.push(ta.svg);
  o.push(arrow(584, ta.yBd - 6, 636, ta.yBd - 6, { w: 3.5, marker: 'ahR', color: C.rust }));
  const x = 640, w = 220;
  o.push(rect(x, 100, w, 150, C.cream, C.olive, 3, 14));
  o.push(lines(x + w / 2, 134, ['Receipts total 10,370', 'Payments total 11,040'], { size: 15, anchor: 'middle', weight: 700 }, 24));
  o.push(lines(x + w / 2, 196, ['Payments exceed', 'receipts by 670'], { size: 15, anchor: 'middle' }, 22));
  o.push(rect(x, ta.yBd - 40, w, 80, '#f3d9c8', C.rust, 3, 14));
  o.push(t(x + w / 2, ta.yBd - 10, 'Trial balance', { size: 14, anchor: 'middle', fill: C.muted }));
  o.push(t(x + w / 2, ta.yBd + 14, 'Credit column: 670', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
  const yn = 100 + ta.height + 22;
  const n = note(40, yn, 820, [
    'Balance each account first: the side of the balance b/d decides the trial balance column.',
    'Here the balance b/d sits on the credit side: an overdraft of 670.',
    ['Reading the side wrongly is the most common reason a bank balance lands in the wrong column.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, yn + n.height + 35, 'From a ledger account to a trial balance column', o.join('\n'));
}

// ---------- 2. Column rules ----------
function columns() {
  const o = [];
  const cols = [
    ['Debit column', ['Assets', 'Expenses', 'Drawings'], [['Sales returns', 'reduces revenue'], ['Carriage inwards and outwards', 'both expenses'], ['Opening inventory', 'brought forward']], C.tealLight, C.tealDark, 40],
    ['Credit column', ['Liabilities', 'Income', 'Capital'], [['Purchases returns', 'reduces purchases'], ['Allowance for irrecoverable debts', 'reduces receivables'], ['Provision for depreciation', 'reduces the asset'], ['Rent received, commission received', 'income'], ['Bank overdraft', 'owed to the bank']], C.cream, C.olive, 460],
  ];
  cols.forEach(([head, base, tricky, fill, edge, x]) => {
    o.push(rect(x, 105, 400, 400, fill, edge, 3.5, 14));
    o.push(t(x + 200, 142, head, { size: 22, weight: 700, anchor: 'middle', fill: edge }));
    o.push(t(x + 20, 176, base.join('  ·  '), { size: 16, weight: 700 }));
    o.push(t(x + 20, 206, 'Items that cause most errors', { size: 13, weight: 700, fill: C.rust }));
    tricky.forEach(([a, b], i) => {
      const y = 218 + i * 54;
      o.push(rect(x + 16, y, 368, 46, '#ffffff', edge, 2, 8));
      o.push(t(x + 28, y + 20, a, { size: 14.5, weight: 700 }));
      o.push(t(x + 28, y + 38, b, { size: 13, fill: C.muted }));
    });
  });
  o.push(rect(40, 524, 820, 52, '#f3d9c8', C.rust, 3, 12));
  o.push(t(450, 556, 'Closing inventory is not in the trial balance: it is usually given as a note below it.', { size: 16, weight: 700, anchor: 'middle' }));
  const n = note(40, 596, 820, [
    'Debit: asset, expense or drawings. Credit: liability, income or capital.',
    'Allowances and provisions go in the credit column because they reduce an asset.',
    ['Do not put them in the debit column because they “belong to” an asset.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 596 + n.height + 35, 'Which column does each balance go in?', o.join('\n'));
}

// ---------- 3. Redrafting ----------
function redraft() {
  const o = [];
  o.push(t(40, 100, 'Harlow Cycle Repairs, 31 December 2025: six items were wrong', { size: 18, weight: 700 }));
  o.push(t(470, 134, 'Drafted in', { size: 14, weight: 700, fill: C.muted }));
  o.push(t(630, 134, 'Correct place', { size: 14, weight: 700, fill: C.muted }));
  const rows = [
    ['Inventory at 31 December 2025', '5,100', 'Debit', 'Not in the trial balance (a note)'],
    ['Sales returns', '1,300', 'Credit', 'Debit'],
    ['Purchases returns', '900', 'Debit', 'Credit'],
    ['Allowance for irrecoverable debts', '400', 'Debit', 'Credit'],
    ['Bank overdraft', '1,750', 'Debit', 'Credit'],
    ['Discount received', '280', 'Debit', 'Credit'],
  ];
  rows.forEach(([a, v, from, to], i) => {
    const y = 144 + i * 46;
    o.push(rect(40, y, 820, 38, i % 2 ? '#ffffff' : C.tealLight, C.panelEdge, 1.5, 8));
    o.push(t(54, y + 25, a, { size: 15.5, weight: 700 }));
    o.push(t(392, y + 25, v, { size: 15.5, anchor: 'end' }));
    o.push(t(470, y + 25, from, { size: 15.5, fill: C.rust, weight: 700 }));
    o.push(arrow(540, y + 19, 600, y + 19, { w: 2.5 }));
    o.push(t(630, y + 25, to, { size: i === 0 ? 14 : 15.5, fill: C.tealDark, weight: 700 }));
  });
  const yb = 144 + 6 * 46 + 14;
  o.push(rect(40, yb, 400, 92, '#f3d9c8', C.rust, 3, 12));
  o.push(t(240, yb + 28, 'Draft did not agree', { size: 16, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(240, yb + 62, 'Dr 185,760   Cr 176,600', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(arrow(444, yb + 46, 456, yb + 46, { w: 3 }));
  o.push(rect(460, yb, 400, 92, C.teal, C.tealDark, 3, 12));
  o.push(t(660, yb + 28, 'Corrected trial balance', { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(660, yb + 62, 'Dr 178,630   Cr 178,630', { size: 19, weight: 700, anchor: 'middle' }));
  const yn = yb + 116;
  const n = note(40, yn, 820, [
    'Moving a balance to the other column changes the difference between the totals by twice it.',
    'That is why one misplaced item of 400 creates a gap of 800.',
    ['Show the check: 185,760 − 8,430 + 1,300 = 178,630 on the debit side.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, yn + n.height + 35, 'Redrafting a trial balance', o.join('\n'));
}

// ---------- 4. What it proves ----------
function proves() {
  const o = [];
  o.push(rect(40, 105, 380, 330, C.tealLight, C.tealDark, 3.5, 14));
  o.push(t(230, 142, 'What it does', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
  [['Checks the arithmetic of the double entry: every debit matched by an equal credit.'], ['Lists all the balances in one place, ready for the financial statements.'], ['If it disagrees, tells you an error exists.']].forEach(([s], i) => {
    const y = 168 + i * 86;
    o.push(rect(58, y, 344, 72, '#ffffff', C.tealDark, 2, 8));
    o.push(lines(72, y + 28, wrap(s, 46), { size: 14.5 }, 21));
  });
  o.push(rect(440, 105, 420, 330, '#f3d9c8', C.rust, 3.5, 14));
  o.push(t(650, 142, 'What it cannot do', { size: 22, weight: 700, anchor: 'middle', fill: C.rust }));
  const lim = ['Some errors leave it agreeing', 'It does not locate errors', 'It is not a financial statement', 'It is drawn up before year-end adjustments', 'It covers one date only'];
  lim.forEach((s, i) => {
    const y = 164 + i * 52;
    o.push(rect(458, y, 384, 42, '#ffffff', C.rust, 2, 8));
    o.push(t(474, y + 27, (i + 1) + '  ' + s, { size: 15, weight: 700 }));
  });
  o.push(rect(40, 452, 820, 74, C.cream, C.olive, 3, 12));
  o.push(t(60, 480, 'Errors that leave it agreeing:', { size: 15, weight: 700, fill: C.olive }));
  o.push(t(60, 506, 'omission, commission, principle, original entry, complete reversal and compensating errors', { size: 15 }));
  const n = note(40, 546, 820, [
    'Example: repairs of $900 debited to the motor van account instead of repairs.',
    'Both totals are still correct, but non-current assets and profit are overstated by $900.',
    ['A useful first check, but never proof that the accounts are correct.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 546 + n.height + 35, 'What a trial balance does and does not prove', o.join('\n'));
}

export const figures = [
  { name: '01-bank-account-to-column', after: '## Step 1: balance each ledger account', svg: bank(),
    alt: 'The bank account of Corrin Print for March 2026. Debits: balance b/d 2,640, trade receivables 6,310, revenue 1,420 and balance c/d 670; credits: trade payables 4,980, wages 3,750, drawings 900 and rent 1,410; each side totals 11,040. The balance b/d of 670 sits on the credit side, an overdraft, so it goes in the credit column of the trial balance.',
    caption: 'The side of the balance b/d decides the trial balance column.' },
  { name: '02-column-rules', after: '## Step 2: put each balance in the right column', svg: columns(),
    alt: 'Two columns. Debit: assets, expenses, drawings, sales returns, carriage inwards and outwards, opening inventory. Credit: liabilities, income, capital, purchases returns, allowance for irrecoverable debts, provision for depreciation, rent and commission received, bank overdraft. Closing inventory is not in the trial balance.',
    caption: 'Debit and credit columns, with the items that cause most errors.' },
  { name: '03-redraft-trial-balance', after: '## Worked example 1: redrafting a trial balance', svg: redraft(),
    alt: 'Six misplaced items in the Harlow Cycle Repairs draft trial balance: closing inventory 5,100 removed, sales returns 1,300 moved to debit, and purchases returns 900, allowance for irrecoverable debts 400, bank overdraft 1,750 and discount received 280 moved to credit. The draft totals of 185,760 and 176,600 become 178,630 on both sides.',
    caption: 'Six corrections turn a trial balance that does not agree into one that does.' },
  { name: '04-what-it-proves', after: '## 1.2.2 What a trial balance does and does not prove', svg: proves(),
    alt: 'What a trial balance does: checks the arithmetic of double entry, lists balances ready for the statements and shows that an error exists. What it cannot do: five limitations, including that some errors leave it agreeing, it does not locate errors, it is not a financial statement, it is drawn up before year-end adjustments and it covers one date only.',
    caption: 'An agreeing trial balance checks the arithmetic, nothing more.' },
];
