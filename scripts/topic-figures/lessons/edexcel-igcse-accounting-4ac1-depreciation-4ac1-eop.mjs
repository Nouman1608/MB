// Figure for Edexcel IGCSE Accounting 4AC1, Depreciation (end of period, 5.2): the notes' reducing balance, part-year and disposal reminders.
import { C, svg } from '../style.mjs';
import { rect } from '../shapes.mjs';
import { card, ft } from '../edexcel-igcse-accounting-helpers.mjs';

export const slug = 'edexcel-igcse-accounting-4ac1-depreciation-4ac1-eop';
const W = 900;

function fig() {
  const o = [];
  const rows = (x, y0, list) => list.forEach(([a, b, strong, fill], i) => {
    const y = y0 + i * 54;
    o.push(rect(x + 20, y, 360, 44, fill || '#ffffff', C.panelEdge, 2, 8));
    o.push(ft(x + 34, y + 29, a, 250, { size: 16, weight: strong ? 700 : 400 }));
    o.push(ft(x + 366, y + 29, b, 0, { size: 18, weight: 700, anchor: 'end' }));
  });
  o.push(card(40, 100, 400, 410, 'Reducing balance at 25%', C.tealLight, C.tealDark));
  rows(40, 152, [
    ['Machinery cost', '50,000'],
    ['Provision to date', '(18,000)'],
    ['Carrying value', '32,000', true],
    ['Charge: 25% × 32,000', '8,000', false, C.cream],
    ['New provision: 18,000 + 8,000', '26,000'],
    ['New carrying value', '24,000', true],
  ]);
  o.push(ft(60, 490, 'The rate is applied to carrying value, not cost.', 340, { size: 15, fill: C.muted }));
  o.push(card(460, 100, 400, 410, 'Disposal', C.cream, C.olive));
  rows(460, 152, [
    ['Cost', '15,000'],
    ['Depreciation to date', '(9,600)'],
    ['Carrying value', '5,400', true],
    ['Sold for', '6,100'],
    ['Profit on disposal', '700', true, '#ffffff'],
  ]);
  o.push(ft(480, 454, 'Profit = proceeds − carrying value', 340, { size: 16, weight: 700, fill: C.tealDark }));
  o.push(ft(480, 478, '6,100 − 5,400 = 700', 340, { size: 16, weight: 700, fill: C.tealDark }));
  o.push(rect(40, 530, 820, 64, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(ft(60, 559, 'Part-year policy: machine costing 9,600 bought 1 May, year end 31 December, 10% on cost.', 780, { size: 16 }));
  o.push(ft(60, 583, '8 months owned: 9,600 × 10% × 8/12 = 640', 780, { size: 17, weight: 700, fill: C.tealDark }));
  return svg(W, 624, 'Depreciation reminders', o.join('\n'));
}

export const figures = [
  { name: '01-depreciation-reminders', after: '## 1. Reading depreciation in a trial balance', svg: fig(),
    alt: 'Three depreciation calculations. Reducing balance at 25 percent: machinery cost 50,000, provision 18,000, carrying value 32,000; charge 25 percent of 32,000 is 8,000; new provision 26,000; new carrying value 24,000. Disposal: cost 15,000, depreciation to date 9,600, carrying value 5,400, sold for 6,100, so profit on disposal of 700. Part-year policy: a machine costing 9,600 bought on 1 May with a 31 December year end owned 8 months, charge 9,600 times 10 percent times 8 over 12 is 640.',
    caption: 'Reducing balance, disposal profit and a part-year charge in figures.' },
];
