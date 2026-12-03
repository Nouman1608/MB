// Figure for OxfordAQA International GCSE Accounting 9215, Computers in accounting (3.5).
// Content is the lesson's own manual versus computerised stage table.
import { C, svg, t } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-accounting-9215-computers-in-accounting';
const W = 900;

function stages() {
  const o = [];
  const rows = [
    ['Book of prime entry', ['Written by hand in the day book'], ['Recorded when the invoice is entered']],
    ['Ledger posting', ['Copied by hand to two accounts'], ['Both sides posted automatically']],
    ['Balancing accounts', ['Added and balanced by hand'], ['Balances update instantly']],
    ['Trial balance', ['Listed and totalled, may not agree'], ['Produced on demand, always agrees']],
    ['Control accounts', ['Prepared separately as a check'], ['Built in, from the same entries']],
    ['Financial statements', ['Prepared from the trial balance', 'by hand'], ['Produced from the ledger at the', 'click of a report']],
  ];
  const x1 = 250, x2 = 570, cw = 300, y0 = 150, rh = 58;
  o.push(rect(x1, 108, cw, 36, '#f3d9c8', C.rust, 3, 10), t(x1 + cw / 2, 133, 'Manual method', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(rect(x2, 108, cw, 36, C.tealLight, C.tealDark, 3, 10), t(x2 + cw / 2, 133, 'Computerised software', { size: 20, weight: 700, anchor: 'middle' }));
  rows.forEach(([label, a, b], i) => {
    const y = y0 + i * rh;
    o.push(rect(40, y + 3, 820, rh - 6, i % 2 ? '#ffffff' : '#fbfcfc', C.panelEdge, 1.5, 8));
    o.push(t(54, y + 34, label, { size: 16, weight: 700 }));
    [[x1, a], [x2, b]].forEach(([x, ls]) => {
      const base = ls.length === 1 ? y + 34 : y + 25;
      ls.forEach((s, k) => o.push(t(x + 12, base + k * 19, s, { size: 15 })));
    });
  });
  const ny = y0 + rows.length * rh + 18;
  const n = note(40, ny, 820, [
    'One entry by a person replaces several copying steps.',
    ['The person still decides which account and what amount, so input errors survive.', { fill: C.rust }],
  ]);
  o.push(n.svg);
  return svg(W, ny + n.height + 30, 'Recording a transaction: manual and computerised', o.join('\n'));
}

export const figures = [
  { name: '01-manual-vs-computerised', after: '## The recording process, manual and computerised', svg: stages(),
    alt: 'Table comparing manual and computerised recording. Book of prime entry: written by hand, or recorded when the invoice is entered. Ledger posting: copied by hand to two accounts, or both sides posted automatically. Balancing: by hand, or instant. Trial balance: may not agree, or always agrees. Control accounts: prepared separately, or built in. Financial statements: prepared by hand, or produced at the click of a report.',
    caption: 'One entry by a person replaces several manual copying steps.' },
];
