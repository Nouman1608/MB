// Figure for Edexcel IGCSE Accounting 4AC1, Irrecoverable debts (end of period, 5.3): the notes' order-of-work reminder.
import { C, svg } from '../style.mjs';
import { rect } from '../shapes.mjs';
import { card, ft } from '../edexcel-igcse-accounting-helpers.mjs';

export const slug = 'edexcel-igcse-accounting-4ac1-irrecoverable-debts-4ac1-eop';
const W = 900;

function fig() {
  const o = [];
  const rows = (x, y0, list, w = 400) => list.forEach(([a, b, strong, fill], i) => {
    const y = y0 + i * 54;
    o.push(rect(x + 20, y, w, 44, fill || '#ffffff', C.panelEdge, 2, 8));
    o.push(ft(x + 34, y + 29, a, 300, { size: 16, weight: strong ? 700 : 400 }));
    o.push(ft(x + 20 + w - 14, y + 29, b, 0, { size: 18, weight: 700, anchor: 'end' }));
  });
  o.push(card(40, 100, 440, 410, 'Order of work', C.tealLight, C.tealDark));
  rows(40, 152, [
    ['Trade receivables per trial balance', '30,400'],
    ['Write off the irrecoverable debt', '(400)'],
    ['Receivables after write-off', '30,000', true],
    ['Required provision: 3% × 30,000', '900', false, C.cream],
    ['Opening provision', '1,050'],
    ['Decrease in provision', '150', true],
  ]);
  o.push(ft(60, 492, 'Rate applied after the write-off, never before.', 400, { size: 15, fill: C.muted }));
  o.push(card(500, 100, 360, 410, 'Where it appears', C.cream, C.olive));
  o.push(ft(520, 164, 'Income statement', 320, { size: 17, weight: 700 }));
  o.push(ft(520, 192, 'Irrecoverable debts: expense 400', 320, { size: 16 }));
  o.push(ft(520, 218, 'Decrease in provision: income 150', 320, { size: 16 }));
  o.push(ft(520, 274, 'Statement of financial position', 320, { size: 17, weight: 700 }));
  rows(500, 292, [
    ['Trade receivables', '30,000'],
    ['Less provision', '(900)'],
    ['Net trade receivables', '29,100', true, '#ffffff'],
  ], 320);
  return svg(W, 540, 'Irrecoverable debts and the provision', o.join('\n'));
}

export const figures = [
  { name: '01-order-of-work', after: '## 1. What a trial balance tells you', svg: fig(),
    alt: 'Order of work for irrecoverable debts and the provision. Trade receivables per the trial balance 30,400; write off the irrecoverable debt of 400 to give 30,000; required provision 3 percent of 30,000 is 900; opening provision 1,050; decrease in provision 150. In the income statement, irrecoverable debts of 400 are an expense and the 150 decrease in the provision is income. In the statement of financial position, trade receivables 30,000 less provision 900 gives net trade receivables of 29,100.',
    caption: 'Write off first, then apply the rate; only the change in the provision reaches the income statement.' },
];
