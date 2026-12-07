// Figures for OCR A Level Business H431, Services (production process): support centre capacity.
import { C, svg, t, rect, fin, same } from './_ocr-bus-prodlc-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-services-production-process';

function capacity() {
  const perAgent = 400 / 6; same(+perAgent.toFixed(1), 66.7, 'perAgent');
  same(Math.ceil(600 / perAgent - 1e-9), 9, 'agents'); same(9 * 120, 1080, 'cost'); same(1080 / 600, 1.8, 'cpc');
  same(Math.round(8 * perAgent), 533, 'cap8'); same(Math.round(600 - 8 * perAgent), 67, 'miss');
  const o = [];
  const x0 = 60, sc = 640 / 600;
  const bars = [
    ['Daily demand', 600, C.muted, '600 calls', '600 calls a day, 6 minutes each'],
    ['Capacity with 9 agents', 600, C.tealDark, '9 × 66.7 = 600 calls', 'Daily cost 9 × £120 = £1,080, which is £1.80 a call'],
    ['Capacity with 8 agents', 533, C.rust, '8 × 66.7 = 533 calls', 'About 67 calls a day are missed'],
  ];
  bars.forEach(([n, v, col, lab, sub], i) => {
    const y = 160 + i * 116;
    o.push(t(x0, y, n, { size: 18, weight: 700 }));
    o.push(rect(x0, y + 12, v * sc, 42, col, col, 0, 0));
    o.push(t(x0 + v * sc / 2, y + 40, lab, { size: 17, weight: 700, anchor: 'middle', fill: '#ffffff' }));
    o.push(t(x0, y + 78, sub, { size: 15, fill: C.muted }));
    if (i === 2) {
      o.push(rect(x0 + v * sc, y + 12, (600 - v) * sc, 42, '#ffffff', C.rust, 2.5, 0));
      o.push(t(x0 + v * sc + (600 - v) * sc / 2, y + 40, '67', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
    }
  });
  o.push(t(x0, 118, 'Each agent handles 400 ÷ 6 = 66.7 calls a day (400 productive minutes)', { size: 17, weight: 700 }));
  return fin('Support centre: sizing a service team', o, 160 + 3 * 116 + 4, [
    'Agents needed = 600 ÷ 66.7 = 9',
    'A service cannot be stored, so missed capacity means waiting or lost customers.',
  ]);
}

export const figures = [
  { name: '01-capacity', after: '### Worked example 1: sizing a service team', svg: capacity(),
    alt: 'Bar chart for a customer support centre. Daily demand is 600 calls. With 9 agents, each handling 66.7 calls, capacity is 600 calls and the daily cost is 1,080 pounds, 1.80 pounds a call. With 8 agents, capacity is 533 calls, so about 67 calls a day are missed.',
    caption: 'Support centre: 600 calls a day need 9 agents; with 8 agents capacity is 533 calls and about 67 calls are missed.' },
];
