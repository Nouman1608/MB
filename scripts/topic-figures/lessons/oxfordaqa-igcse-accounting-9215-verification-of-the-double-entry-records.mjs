// Figure for OxfordAQA International GCSE Accounting 9215, Verification of the double entry records (3.2).
// Content is the lesson's own table of the four techniques and what each compares.
import { C, svg, t } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-accounting-9215-verification-of-the-double-entry-records';
const W = 900;

function techniques() {
  const o = [];
  const rows = [
    ['Trial balance', ['Total of debit balances'], ['Total of credit balances'], C.cream, C.olive],
    ['Receivables ledger', ['Totals from the sales journal, cash book,', 'sales returns journal, general journal'], ['Total of the individual', 'customer balances'], C.tealLight, C.tealDark],
    ['Payables ledger', ['Totals from the purchases journal, cash book,', 'purchases returns journal, general journal'], ['Total of the individual', 'supplier balances'], '#dfe9f6', C.blue],
    ['Bank reconciliation', ['Cash book (bank columns)'], ['Bank statement'], '#f3d9c8', C.rust],
  ];
  o.push(t(60, 134, 'Technique', { size: 16, weight: 700, fill: C.muted }));
  o.push(t(275, 134, 'One record', { size: 16, weight: 700, fill: C.muted }));
  o.push(t(690, 134, 'Compared with', { size: 16, weight: 700, fill: C.muted }));
  rows.forEach(([name, a, b, fill, edge], i) => {
    const y = 146 + i * 92;
    o.push(rect(40, y, 820, 80, fill, edge, 3, 14));
    if (name.endsWith('ledger')) {
      o.push(t(56, y + 34, name, { size: 18, weight: 700, fill: edge }), t(56, y + 56, 'control account', { size: 16, weight: 700, fill: edge }));
    } else o.push(t(56, y + 45, name, { size: 18, weight: 700, fill: edge }));
    const mid = (ls, x) => ls.forEach((s, k) => o.push(t(x, y + (ls.length === 1 ? 46 : 34) + k * 21, s, { size: 15 })));
    mid(a, 275);
    o.push(t(655, y + 47, 'vs', { size: 20, weight: 700, anchor: 'middle', fill: edge }));
    mid(b, 690);
  });
  const n = note(40, 530, 820, [
    'Agreement supports the records; a difference proves there is an error.',
    ['For the bank, a difference may also be a timing difference still to be explained.', { fill: C.tealDark }],
    ['Control accounts are memorandum records: they sit outside the double entry.', { fill: C.rust }],
  ]);
  o.push(n.svg);
  return svg(W, 530 + n.height + 30, 'The four verification techniques: what is compared', o.join('\n'));
}

export const figures = [
  { name: '01-four-techniques', after: '## The four techniques at a glance', svg: techniques(),
    alt: 'Four rows showing what each verification technique compares. Trial balance: total of debit balances against total of credit balances. Receivables ledger control account: totals from the sales journal, cash book, sales returns journal and general journal against the total of customer balances. Payables ledger control account: totals from the purchases journal, cash book, purchases returns journal and general journal against the total of supplier balances. Bank reconciliation: the cash book bank columns against the bank statement.',
    caption: 'Each technique compares two independently produced records.' },
];
