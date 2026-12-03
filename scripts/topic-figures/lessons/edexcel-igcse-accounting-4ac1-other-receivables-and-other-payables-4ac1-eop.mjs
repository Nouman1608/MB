// Figure for Edexcel IGCSE Accounting 4AC1, Other receivables and other payables (end of period, 5.4): the notes' three reminders and the grouping example.
import { C, svg } from '../style.mjs';
import { rect } from '../shapes.mjs';
import { ft } from '../edexcel-igcse-accounting-helpers.mjs';

export const slug = 'edexcel-igcse-accounting-4ac1-other-receivables-and-other-payables-4ac1-eop';
const W = 900;

function fig() {
  const o = [];
  const cards = [
    ['Electricity (expense owing)', 'Paid 4,200; opening owing 350; closing owing 410', 'Expense 4,200 − 350 + 410 = 4,260', 'Closing owing 410 is an other payable', C.cream, C.olive],
    ['Insurance (expense prepaid)', '1,800 paid 1 September for 12 months; year end 31 December', '150 a month; 4 months used: expense 600', 'Other receivable 1,200', C.tealLight, C.tealDark],
    ['Rent received (income in advance)', '9,600 received, includes 800 for next year', 'Income 9,600 − 800 = 8,800', 'Other payable 800', C.cream, C.olive],
  ];
  cards.forEach(([head, l1, l2, l3, fill, edge], i) => {
    const y = 100 + i * 130;
    o.push(rect(40, y, 820, 116, fill, edge, 3.5, 16));
    o.push(ft(60, y + 32, head, 780, { size: 19, weight: 700, fill: edge }));
    o.push(ft(60, y + 60, l1, 780, { size: 16 }));
    o.push(ft(60, y + 86, l2, 400, { size: 17, weight: 700 }));
    o.push(ft(840, y + 86, l3, 340, { size: 17, weight: 700, anchor: 'end', fill: edge }));
  });
  o.push(rect(40, 490, 820, 100, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(ft(60, 522, 'In the statement of financial position, group them but never net one total against the other', 780, { size: 16, weight: 700 }));
  o.push(ft(60, 552, 'Other receivables: insurance prepaid 1,200 + interest due 150 = 1,350 (current assets)', 780, { size: 16 }));
  o.push(ft(60, 576, 'Other payables: wages owing 900 + rent received in advance 800 = 1,700 (current liabilities)', 780, { size: 16 }));
  return svg(W, 614, 'Other receivables and other payables in figures', o.join('\n'));
}

export const figures = [
  { name: '01-three-reminders', after: '## 2. Adjusting a trial balance', svg: fig(),
    alt: 'Three adjustments and a grouping example. Electricity: paid 4,200, opening owing 350, closing owing 410, so the expense is 4,200 less 350 plus 410, which is 4,260, and the closing 410 is an other payable. Insurance: 1,800 paid on 1 September for 12 months, 150 a month, 4 months used so the expense is 600 and the other receivable is 1,200. Rent received: 9,600 received including 800 for next year, so income is 8,800 and the other payable is 800. Grouping: insurance prepaid 1,200 and interest due 150 give other receivables of 1,350; wages owing 900 and rent received in advance 800 give other payables of 1,700.',
    caption: 'Work out the expense or income for the year; the other receivable or other payable is the balance left over.' },
];
