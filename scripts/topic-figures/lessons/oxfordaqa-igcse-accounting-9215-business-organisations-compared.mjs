// Figure for OxfordAQA International GCSE Accounting 9215, Business organisations compared (3.4).
// Content is the lesson's own share capital versus loan capital table.
import { C, svg, t } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-accounting-9215-business-organisations-compared';
const W = 900;

function capital() {
  const o = [];
  const rows = [
    ['Provided by', ['Shareholders, who become owners'], ['Lenders, who are not owners']],
    ['Return', ['Dividends, paid only if the directors', 'decide to and there are profits'], ['Interest, which must be paid', 'whether or not there is a profit']],
    ['Repayment', ['Not normally repaid while the', 'company continues'], ['Repaid on an agreed date']],
    ['Control', ['Ordinary shareholders vote'], ['No vote']],
    ['Statement of', ['Equity'], ['Non-current liability (current', 'once due within a year)']],
    ['Income statement', ['Dividends are not an expense'], ['Interest is an expense']],
  ];
  const x1 = 215, x2 = 548, cw = 322, y0 = 150, rh = 62;
  o.push(rect(x1, 108, cw, 38, C.cream, C.olive, 3, 10), t(x1 + cw / 2, 134, 'Share capital', { size: 21, weight: 700, anchor: 'middle' }));
  o.push(rect(x2, 108, cw, 38, C.tealLight, C.tealDark, 3, 10), t(x2 + cw / 2, 134, 'Loan capital (debentures)', { size: 21, weight: 700, anchor: 'middle' }));
  rows.forEach(([label, a, b], i) => {
    const y = y0 + i * rh;
    o.push(rect(40, y + 4, 830, rh - 8, i % 2 ? '#ffffff' : '#fbfcfc', C.panelEdge, 1.5, 8));
    if (label === 'Statement of') {
      o.push(t(54, y + 28, 'Statement of', { size: 16, weight: 700 }), t(54, y + 47, 'financial position', { size: 16, weight: 700 }));
    } else o.push(t(54, y + 37, label, { size: 16, weight: 700 }));
    [[x1, a], [x2, b]].forEach(([x, ls]) => {
      const base = ls.length === 1 ? y + 37 : y + 28;
      ls.forEach((s, k) => o.push(t(x + 12, base + k * 20, s, { size: 15 })));
    });
  });
  const ny = y0 + rows.length * rh + 18;
  const n = note(40, ny, 820, [
    'Share capital makes the providers owners; loan capital makes them lenders.',
    ['Owners who want to keep control favour loan capital over issuing shares to outsiders.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, ny + n.height + 30, 'Share capital or loan capital?', o.join('\n'));
}

export const figures = [
  { name: '01-share-or-loan-capital', after: '## Share capital and loan capital', svg: capital(),
    alt: 'Two-column comparison of share capital and loan capital. Share capital: provided by shareholders who become owners; dividends paid only if directors decide and there are profits; not normally repaid; ordinary shareholders vote; shown as equity; dividends are not an expense. Loan capital: provided by lenders who are not owners; interest must be paid whether or not there is a profit; repaid on an agreed date; no vote; shown as a non-current liability; interest is an expense.',
    caption: 'Shareholders are owners paid dividends; lenders are paid compulsory interest.' },
];
