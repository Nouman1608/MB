// Figures for Edexcel A Level Accounting YAC11, Correction of errors.
// Numbers are the lesson's own (the 600 cheque, Morven Electrical, Kestrel Hardware).
import { C, svg, panel, t, arrow } from '../style.mjs';
import { line, rect, note } from '../shapes.mjs';

export const slug = 'edexcel-a-level-accounting-yac11-correction-of-errors';
const W = 900;
const wrap = (s, n) => { const L = []; let c = ''; for (const x of s.split(' ')) { if ((c + ' ' + x).trim().length > n) { L.push(c); c = x; } else c = (c + ' ' + x).trim(); } if (c) L.push(c); return L; };
const lines = (x, y, arr, o = {}, lh = 20) => arr.map((s, i) => t(x, y + i * lh, s, o)).join('');

// A ledger T account. dr, cr: [[label, amount]]; total: text. Returns { svg, height }.
function tacc(x, y, w, title, dr, cr, total, size = 15) {
  const o = [];
  const half = w / 2, n = Math.max(dr.length, cr.length);
  const h = 96 + n * 30 + 56;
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
  return { svg: o.join(''), height: h };
}

// ---------- 1. One test ----------
function test() {
  const o = [];
  o.push(rect(190, 105, 520, 84, '#dfe9f6', C.blue, 3.5, 16));
  o.push(t(450, 140, 'Were equal amounts posted to', { size: 20, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(450, 168, 'the debit side and the credit side?', { size: 20, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(arrow(330, 192, 230, 240, { w: 3.5, marker: 'ahT', color: C.tealDark }));
  o.push(arrow(570, 192, 670, 240, { w: 3.5, marker: 'ahR', color: C.rust }));
  o.push(t(240, 222, 'Yes', { size: 20, weight: 700, fill: C.tealDark, anchor: 'end' }));
  o.push(t(660, 222, 'No', { size: 20, weight: 700, fill: C.rust }));
  o.push(rect(40, 246, 400, 150, C.tealLight, C.tealDark, 3.5, 14));
  o.push(t(240, 282, 'Trial balance still agrees', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(240, 312, 'No suspense entry', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(lines(240, 342, ['Even if the accounts are wrong, or the', 'amount is wrong but equal on both sides.'], { size: 14.5, anchor: 'middle' }, 21));
  o.push(rect(460, 246, 400, 150, '#f3d9c8', C.rust, 3.5, 14));
  o.push(t(660, 282, 'Totals differ', { size: 19, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(660, 312, 'Correct through suspense', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(lines(660, 342, ['The correction must pass through the', 'suspense account.'], { size: 14.5, anchor: 'middle' }, 21));
  o.push(rect(40, 416, 820, 92, C.cream, C.olive, 3, 14));
  o.push(t(60, 446, 'Test case: a 600 cheque from a customer', { size: 17, weight: 700, fill: C.olive }));
  o.push(lines(60, 474, ['Debited to bank and also debited to the customer’s account: 1,200 more on the debit side', 'than the credit side, so it affects the balancing even though both “sides” were posted.'], { size: 15 }, 21));
  const n = note(40, 528, 820, [
    'The test works for errors that do not fit a named type.',
    'One question, asked of every error, decides whether suspense is needed.',
    ['Answer it before writing any journal.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 528 + n.height + 35, 'Does the error affect the trial balance?', o.join('\n'));
}

// ---------- 2. The 600 cheque journal ----------
function journal() {
  const o = [];
  const cx = [250, 560, 860];
  o.push(panel(40, 100, 820, 330, '#ffffff', C.panelEdge));
  o.push(t(262, 140, 'Debit', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(t(572, 140, 'Credit', { size: 18, weight: 700, fill: C.rust }));
  o.push(line(56, 154, 844, 154, C.ink, 2.5));
      const rows = [
    ['What was done', ['Bank 600', 'Trade receivables 600'], ['none'], C.cream],
    ['What should have been done', ['Bank 600'], ['Trade receivables 600'], C.tealLight],
    ['Correction', ['Suspense 1,200'], ['Trade receivables 1,200'], '#f3d9c8'],
  ];
  rows.forEach(([lab, d, c, fill], i) => {
    const y = 164 + i * 88;
    o.push(rect(52, y, 796, 76, fill, C.panelEdge, 1.5, 10));
    o.push(lines(64, y + 32, wrap(lab, 16), { size: 16, weight: 700 }, 22));
    o.push(lines(262, y + 32, d, { size: 16 }, 24));
    o.push(lines(572, y + 32, c, { size: 16 }, 24));
  });
  o.push(t(450, 424 - 2, '', { size: 1 }));
  const n = note(40, 452, 820, [
    'The bank entry was right, so it is not touched.',
    'Receivables needs 1,200 on the credit side: 600 to cancel the wrong debit and 600 for the missing credit.',
    ['Suspense makes up the imbalance. Never alter or erase the original entry.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 452 + n.height + 35, 'Writing the correcting journal', o.join('\n'));
}

// ---------- 3. Suspense account and revised profit ----------
function suspense() {
  const o = [];
  const ta = tacc(40, 100, 510, 'Suspense account',
    [['Rent', '90'], ['Trade receivables control', '1,200']],
    [['Difference per trial balance', '1,060'], ['Trade payables control', '230']], '1,290', 14);
  o.push(ta.svg);
  o.push(t(40 + 255, 100 + ta.height + 26, 'Closes with no balance: 90 + 1,200 − 230 = 1,060', { size: 14.5, anchor: 'middle', fill: C.tealDark, weight: 700 }));
  // revised profit
  const x = 566, w = 294;
  o.push(panel(x, 100, w, ta.height, '#ffffff', C.panelEdge));
  o.push(t(x + w / 2, 132, 'Revised profit', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(line(x + 12, 148, x + w - 12, 148, C.ink, 2.5));
  const rows = [['As first calculated', '38,420', C.ink], ['1 Revenue overstated', '−1,000', C.rust], ['2 Rent overstated', '+90', C.tealDark], ['4 Purchases overstated', '+2,800', C.tealDark]];
  rows.forEach(([a, b, col], i) => { o.push(t(x + 16, 172 + i * 28, a, { size: 15 })); o.push(t(x + w - 16, 172 + i * 28, b, { size: 16, weight: 700, anchor: 'end', fill: col })); });
  o.push(line(x + 12, 270, x + w - 12, 270, C.ink, 2));
  o.push(t(x + 16, 298, 'Revised profit', { size: 16, weight: 700 }));
  o.push(t(x + w - 16, 298, '40,310', { size: 20, weight: 700, anchor: 'end', fill: C.tealDark }));
  const yn = 100 + ta.height + 54;
  const n = note(40, yn, 820, [
    'Opening entry is a credit because the credit column was short by 1,060.',
    'Errors 3 and 5 only change statement of financial position accounts, so profit is unchanged.',
    ['Error 1 (overcast day book) and error 4 (principle) balance, so they do not use suspense.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, yn + n.height + 35, 'Morven Electrical: suspense and revised profit', o.join('\n'));
}

// ---------- 4. Control account correction ----------
function control() {
  const o = [];
  o.push(panel(40, 100, 820, 214, '#ffffff', C.panelEdge));
  o.push(t(640, 132, 'Control account', { size: 15, weight: 700, anchor: 'end', fill: C.tealDark }));
  o.push(t(836, 132, 'List of balances', { size: 15, weight: 700, anchor: 'end', fill: C.rust }));
  o.push(line(52, 142, 848, 142, C.ink, 2.5));
  const rows = [
    ['(i) Customer credit balance of 75 listed as a debit', 'Not affected', '−150'],
    ['(ii) Sales returns day book undercast by 200', '−200', 'Not affected'],
    ['(iii) Irrecoverable debt of 340 not in the general ledger', '−340', 'Not affected'],
    ['(iv) Credit sale invoice of 520 omitted from day book', '+520', '+520'],
  ];
  rows.forEach(([a, b, c], i) => {
    const y = 172 + i * 42;
    o.push(t(56, y, a, { size: 15 }));
    o.push(t(640, y, b, { size: 15.5, weight: 700, anchor: 'end' }));
    o.push(t(836, y, c, { size: 15.5, weight: 700, anchor: 'end' }));
    if (i < 3) o.push(line(52, y + 16, 848, y + 16, C.panelEdge, 1.5));
  });
  const ta = tacc(40, 332, 500, 'Corrected trade receivables control account',
    [['Balance per books', '18,640'], ['Revenue', '520']],
    [['Sales returns', '200'], ['Irrecoverable debts', '340'], ['Balance c/d', '18,620']], '19,160', 15);
  o.push(ta.svg);
  const x = 560, w = 300;
  o.push(rect(x, 332, w, ta.height, C.cream, C.olive, 3, 14));
  o.push(t(x + w / 2, 364, 'Corrected list', { size: 18, weight: 700, anchor: 'middle', fill: C.olive }));
  [['List of balances', '18,250'], ['(i) correction', '−150'], ['(iv) invoice omitted', '+520']].forEach(([a, b], i) => {
    o.push(t(x + 16, 402 + i * 30, a, { size: 15 }));
    o.push(t(x + w - 16, 402 + i * 30, b, { size: 15.5, weight: 700, anchor: 'end' }));
  });
  o.push(line(x + 12, 480, x + w - 12, 480, C.ink, 2));
  o.push(t(x + 16, 508, 'Corrected list', { size: 15.5, weight: 700 }));
  o.push(t(x + w - 16, 508, '18,620', { size: 19, weight: 700, anchor: 'end', fill: C.tealDark }));
  o.push(t(x + w / 2, 538, 'agrees with the control account', { size: 14, anchor: 'middle', fill: C.tealDark }));
  const yn = 332 + ta.height + 22;
  const n = note(40, yn, 820, [
    'Decide where each error sits before correcting anything.',
    'Customer accounts are posted from each document; control accounts from day book totals.',
    ['Adjust the list only for errors in customer accounts, and the control account only for its own.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, yn + n.height + 35, 'Kestrel Hardware: control account and list', o.join('\n'));
}

export const figures = [
  { name: '01-equal-amounts-test', after: '## One test for 1.2.5', svg: test(),
    alt: 'Decision diagram. Question: were equal amounts posted to the debit side and the credit side? Yes: the trial balance still agrees and there is no suspense entry. No: the totals differ and the correction passes through suspense. A 600 cheque debited to both bank and the customer’s account puts 1,200 more on the debit side than the credit side.',
    caption: 'One question decides whether an error affects the trial balance.' },
  { name: '02-correcting-journal', after: '## Writing correcting journals (1.2.6)', svg: journal(),
    alt: 'Table for a 600 cheque. What was done: debit bank 600 and debit trade receivables 600. What should have been done: debit bank 600, credit trade receivables 600. Correction: debit suspense 1,200, credit trade receivables 1,200.',
    caption: 'Compare what was done with what should have been done to find the correction.' },
  { name: '03-suspense-and-revised-profit', after: '## Worked example 1: journals, suspense and revised profit', svg: suspense(),
    alt: 'Morven Electrical’s suspense account: debits of rent 90 and trade receivables control 1,200 total 1,290; credits of the trial balance difference 1,060 and trade payables control 230 total 1,290. Beside it, profit as first calculated 38,420 less 1,000 plus 90 plus 2,800 gives a revised profit of 40,310.',
    caption: 'The suspense account clears; the revised profit is 40,310.' },
  { name: '04-control-account-correction', after: '## Worked example 2: correcting a control account and the list (1.2.9)', svg: control(),
    alt: 'Kestrel Hardware: four errors and their effect on the control account and the list of balances. The corrected control account balances at 18,620 and the corrected list is 18,250 less 150 plus 520, also 18,620.',
    caption: 'After correction, the control account and the list both show 18,620.' },
];
