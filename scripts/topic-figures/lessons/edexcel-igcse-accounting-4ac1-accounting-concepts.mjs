// Figure for Edexcel IGCSE Accounting 4AC1, Accounting concepts (1.2): the notes' quick calculations for prudence, materiality and accruals.
import { C, svg, arrow } from '../style.mjs';
import { rect } from '../shapes.mjs';
import { card, ft } from '../edexcel-igcse-accounting-helpers.mjs';

export const slug = 'edexcel-igcse-accounting-4ac1-accounting-concepts';
const W = 900;

function calcs() {
  const o = [];
  // Prudence card
  o.push(card(40, 110, 420, 400, 'Prudence: debts and provision', C.tealLight, C.tealDark));
  const row = (y, a, b, bold = false, fill = '#ffffff') => {
    o.push(rect(60, y, 380, 44, fill, C.panelEdge, 2, 8));
    o.push(ft(76, y + 29, a, 320, { size: 17, weight: bold ? 700 : 400 }));
    o.push(ft(426, y + 29, b, 0, { size: 18, weight: 700, anchor: 'end' }));
  };
  row(166, 'Trade receivables', '30,000');
  row(222, 'Irrecoverable debt written off', '(2,000)');
  row(278, 'Receivables after write-off', '28,000', true);
  row(334, 'Provision: 4% × 28,000', '1,120');
  row(390, 'Receivables shown', '26,880', true, C.cream);
  o.push(ft(250, 462, 'Profit is lower by 3,120', 380, { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(ft(250, 488, '(2,000 + 1,120, no earlier provision)', 380, { size: 15, anchor: 'middle', fill: C.muted }));
  // Materiality card
  o.push(card(480, 110, 380, 190, 'Materiality', C.cream, C.olive));
  o.push(ft(500, 168, 'Policy: capitalise items of 400 or more', 340, { size: 15 }));
  o.push(rect(500, 190, 160, 90, '#ffffff', C.olive, 2.5, 10));
  o.push(ft(580, 224, 'Stapler 95', 140, { size: 17, weight: 700, anchor: 'middle' }));
  o.push(ft(580, 254, 'Expense', 140, { size: 17, anchor: 'middle', fill: C.rust }));
  o.push(rect(680, 190, 160, 90, '#ffffff', C.olive, 2.5, 10));
  o.push(ft(760, 224, 'Printer 1,600', 140, { size: 17, weight: 700, anchor: 'middle' }));
  o.push(ft(760, 254, 'Non-current asset', 150, { size: 15, anchor: 'middle', fill: C.tealDark }));
  // Accruals card
  o.push(card(480, 320, 380, 190, 'Accruals', C.tealLight, C.tealDark));
  o.push(rect(500, 366, 340, 56, '#ffffff', C.panelEdge, 2, 8));
  o.push(ft(512, 390, 'Dec rent received in January: 700', 320, { size: 15 }));
  o.push(ft(512, 411, 'Other receivable 700, in income', 320, { size: 15, weight: 700 }));
  o.push(rect(500, 434, 340, 56, '#ffffff', C.panelEdge, 2, 8));
  o.push(ft(512, 458, 'Dec wages unpaid at year end: 1,300', 320, { size: 15 }));
  o.push(ft(512, 479, 'Other payable 1,300, in wages', 320, { size: 15, weight: 700 }));
  return svg(W, 540, 'Three concepts in numbers', o.join('\n'));
}

export const figures = [
  { name: '01-concepts-in-numbers', after: '## Prudence: not overstating', svg: calcs(),
    alt: 'Three cards with worked numbers. Prudence: trade receivables 30,000, less an irrecoverable debt of 2,000 gives 28,000; a provision of 4 percent of 28,000 is 1,120; receivables shown are 26,880 and profit is lower by 3,120. Materiality with a policy of capitalising items of 400 or more: a 95 stapler is an expense and a 1,600 printer is a non-current asset. Accruals: December rent received in January of 700 is an other receivable; December wages unpaid of 1,300 are an other payable.',
    caption: 'Prudence, materiality and accruals applied to figures.' },
];
