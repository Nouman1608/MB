// Figures for Edexcel IGCSE Accounting 4AC1, Depreciation (2.5): straight line v reducing balance, and the notes' disposal mini-example.
import { C, svg } from '../style.mjs';
import { rect } from '../shapes.mjs';
import { ft, tAccount } from '../edexcel-igcse-accounting-helpers.mjs';

export const slug = 'edexcel-igcse-accounting-4ac1-depreciation';
const W = 900;

function methods() {
  const o = [];
  o.push(ft(450, 96, 'Cost 12,000, residual value 2,000, life 5 years', 820, { size: 18, anchor: 'middle', fill: C.muted }));
  const base = 410, scale = 220 / 3000;
  o.push(`<line x1="80" y1="${base}" x2="840" y2="${base}" stroke="${C.ink}" stroke-width="3"/>`);
  const years = [['Year 1', 2000, 3000, '2,000', '3,000'], ['Year 2', 2000, 2250, '2,000', '2,250'], ['Year 3', 2000, 1687.5, '2,000', '1,687.50']];
  years.forEach(([lab, sl, rb, slt, rbt], i) => {
    const gx = 110 + i * 240;
    const h1 = sl * scale, h2 = rb * scale;
    o.push(rect(gx, base - h1, 90, h1, C.teal, C.tealDark, 2.5, 3));
    o.push(rect(gx + 100, base - h2, 90, h2, C.sand, C.olive, 2.5, 3));
    o.push(ft(gx + 45, base - h1 - 10, slt, 90, { size: 17, weight: 700, anchor: 'middle' }));
    o.push(ft(gx + 145, base - h2 - 10, rbt, 90, { size: 17, weight: 700, anchor: 'middle' }));
    o.push(ft(gx + 95, base + 32, lab, 0, { size: 18, weight: 700, anchor: 'middle' }));
  });
  o.push(rect(250, 462, 22, 22, C.teal, C.tealDark, 2, 3));
  o.push(ft(282, 480, 'Straight line: (12,000 − 2,000) ÷ 5 = 2,000', 330, { size: 16 }));
  o.push(rect(250, 494, 22, 22, C.sand, C.olive, 2, 3));
  o.push(ft(282, 512, 'Reducing balance: 25% of opening carrying value', 340, { size: 16 }));
  return svg(W, 540, 'Depreciation charge by year: two methods', o.join('\n'));
}

function disposal() {
  const o = [];
  const ta = tAccount(40, 100, 820, 'Disposal account',
    [['Asset at cost', '6,000'], ['Profit to income statement', '340']],
    [['Provision for depreciation', '3,840'], ['Bank (proceeds)', '2,500']],
    '6,340', { size: 17, rowH: 36, cdIndexL: 1 });
  o.push(ta.svg);
  const y = 100 + ta.height + 24;
  o.push(rect(40, y, 820, 96, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(ft(60, y + 30, 'Cost 6,000, accumulated depreciation 3,840, sold for 2,500', 780, { size: 18 }));
  o.push(ft(60, y + 58, 'Carrying value 6,000 − 3,840 = 2,160', 780, { size: 18 }));
  o.push(ft(60, y + 86, 'Profit = proceeds − carrying value = 2,500 − 2,160 = 340', 780, { size: 18, weight: 700, fill: C.tealDark }));
  return svg(W, y + 96 + 28, 'Recording a disposal', o.join('\n'));
}

export const figures = [
  { name: '01-two-methods', after: '## Distinguishing the two methods', svg: methods(),
    alt: 'Bar chart of the annual depreciation charge for an asset costing 12,000 with residual value 2,000 and a 5-year life. Straight line charges 2,000 in each of Years 1, 2 and 3. Reducing balance at 25 percent of opening carrying value charges 3,000 in Year 1, 2,250 in Year 2 and 1,687.50 in Year 3.',
    caption: 'Straight line gives an equal charge; reducing balance gives a falling charge.' },
  { name: '02-disposal-account', after: '## Disposals', svg: disposal(),
    alt: 'Disposal account for an asset with cost 6,000 and accumulated depreciation 3,840, sold for 2,500. Debit side: asset at cost 6,000 and profit to the income statement 340. Credit side: provision for depreciation 3,840 and bank 2,500. Both sides total 6,340. Carrying value is 2,160 and the profit is 2,500 less 2,160, which is 340.',
    caption: 'The profit on disposal is the balancing figure in the disposal account.' },
];
