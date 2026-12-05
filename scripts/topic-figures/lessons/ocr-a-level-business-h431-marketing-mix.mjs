// Figures for OCR A Level Business H431, The marketing mix: price build-up in an export market (Bramble & Co).
import { C, svg, t, rect, line, fin } from './_ocr-bus-1-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-marketing-mix';

function buildup() {
  const o = [];
  const x0 = 330, sc = 7.4; // px per pound
  const bar = (y, a, b, v, col, txt) => {
    o.push(t(50, y + 21, a, { size: 17, weight: 700 }));
    o.push(t(50, y + 41, b, { size: 14, fill: C.muted }));
    o.push(rect(x0, y + 4, v * sc, 42, col, col, 0, 6));
    o.push(t(x0 + v * sc + 10, y + 32, txt, { size: 18, weight: 700 }));
  };
  o.push(t(50, 100, 'Hamper sold abroad through a distributor', { size: 18, weight: 700, fill: C.tealDark }));
  const rows = [
    ['Cost', 'cost of the hamper', 22.0, '£22.00', C.tealDark],
    ['Cost plus shipping', 'add £3.00 shipping', 25.0, '£25.00', C.tealDark],
    ['Landed cost', 'tariff 8% of £25.00 = £2.00', 27.0, '£27.00', C.tealDark],
    ['After distributor margin', '× 1.30', 35.1, '£35.10', C.tealDark],
    ['After retailer margin', '× 1.40', 49.14, '£49.14', C.tealDark],
    ['Shelf price with sales tax', '× 1.20', 58.97, '£58.97', C.rust],
  ];
  rows.forEach((r, i) => bar(112 + i * 56, r[0], r[1], r[2], r[4], r[3]));
  const y2 = 112 + 6 * 56 + 14;
  o.push(line(50, y2 - 6, 850, y2 - 6, C.panelEdge, 2));
  o.push(t(50, y2 + 24, 'For comparison', { size: 18, weight: 700, fill: C.blue }));
  bar(y2 + 36, 'UK price', '22.00 × 1.40 × 1.20', 36.96, C.blue, '£36.96');
  bar(y2 + 92, 'Abroad, direct online', '27.00 × 1.25 × 1.20', 40.5, C.blue, '£40.50');
  return fin('Bramble &amp; Co: building up an export price', o, y2 + 160, [
    'Tariff is charged on cost plus shipping; each margin multiplies the price so far.',
    'Sales tax is added last.',
    'Via the distributor the price is £22.01 (about 60%) above the UK price.',
    'Selling direct online with a 25% margin gives £40.50, which is £18.47 lower.',
  ]);
}

export const figures = [
  { name: '01-export-price', after: '## Worked example 2: price in a foreign market', svg: buildup(),
    alt: 'Bar chart building up the price of a hamper sold abroad through a distributor. Cost £22.00; cost plus £3.00 shipping £25.00; landed cost £27.00 after an 8 percent tariff on £25.00; after a distributor margin of times 1.30 £35.10; after a retailer margin of times 1.40 £49.14; with sales tax times 1.20 £58.97. For comparison the UK price is £36.96 and selling direct online abroad with a 25 percent margin is £40.50.',
    caption: 'Bramble & Co: how an export price builds up step by step (invented figures).' },
];
