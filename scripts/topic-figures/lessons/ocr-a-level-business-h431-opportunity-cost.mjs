// Figures for OCR A Level Business H431, Opportunity cost: an order at full capacity (Thornfield Joinery).
import { C, svg, t, rect, box, row, fin } from './_ocr-bus-1-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-opportunity-cost';

function order() {
  const o = [];
  o.push(t(50, 104, 'Thornfield Joinery at full capacity: a 120-door order uses 480 hours', { size: 19, weight: 700, fill: C.tealDark }));
  const x0 = 50, sc = 560 / 21600, w = 800;
  const bars = [
    ['Contribution from the 120-door order', 19200, C.tealDark, '£19,200'],
    ['Contribution lost: 8 staircases at £2,700 each (the opportunity cost)', 21600, C.rust, '£21,600'],
  ];
  bars.forEach((b, i) => {
    const y = 124 + i * 90;
    o.push(t(x0, y + 22, b[0], { size: 17, weight: 700 }));
    o.push(rect(x0, y + 34, b[1] * sc, 36, b[2], b[2], 0, 6));
    o.push(t(x0 + b[1] * sc + 12, y + 60, b[3], { size: 19, weight: 700 }));
  });
  const y = 124 + 2 * 90 + 6;
  const r = row(50, y, [390, 390], [
    { title: 'Full capacity', body: ['£19,200 − £21,600 = −£2,400', 'Accepting reduces profit by £2,400'], tone: 'rust', size: 16, tsize: 19 },
    { title: 'Spare hours', body: ['No staircases displaced', 'The order adds £19,200'], tone: 'teal', size: 16, tsize: 19 },
  ], 20);
  o.push(r.svg);
  return fin('Opportunity cost: accept the order?', o, y + r.h + 24, [
    'Opportunity cost is the next best alternative given up.',
    'It is not the total of all the rejected options.',
    'The same order can be a good or a bad decision depending on capacity.',
    'Thornfield Joinery (invented figures).',
  ]);
}

export const figures = [
  { name: '01-order-cost', after: '## Worked example 1: an order at full capacity', svg: order(),
    alt: 'Bar chart for Thornfield Joinery at full capacity. A 120-door order brings £19,200 of contribution but uses 480 hours, which would otherwise make 8 staircases worth £2,700 each, a contribution of £21,600 lost. At full capacity accepting reduces profit by £2,400; with spare hours the order would add £19,200.',
    caption: 'Thornfield Joinery: the order earns £19,200 but its opportunity cost at full capacity is £21,600 (invented figures).' },
];
