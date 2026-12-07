// Figure for OCR A Level Business H431, Working capital: the six stages of the cycle and Fenn Furniture's 75-day cycle.
import { C, t, rect, line, dash, arrow, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-working-capital';

// Printed inputs; results recomputed and checked.
const inv = Math.round((120000 / 730000) * 365), rec = Math.round((135000 / 1095000) * 365), pay = Math.round((60000 / 730000) * 365);
const cyc = inv + rec - pay;
if (inv !== 60 || rec !== 45 || pay !== 30 || cyc !== 75) throw new Error('arithmetic check failed');

function cycle() {
  const o = [];
  // six-stage strip
  const stages = [
    ['Cash paid for', 'materials'], ['Materials held', 'as inventory'], ['Production', 'makes goods'],
    ['Finished goods', 'held'], ['Goods sold,', 'usually on', 'credit'], ['Customer pays;', 'cash returns'],
  ];
  const sw = 128, sg = 18, sx = 21, sy = 100, sh = 74;
  stages.forEach((ls, i) => {
    const x = sx + i * (sw + sg);
    o.push(rect(x, sy, sw, sh, i === 5 ? C.cream : C.tealLight, i === 5 ? C.olive : C.tealDark, 2.5, 12));
    ls.forEach((l, j) => o.push(t(x + sw / 2, sy + sh / 2 + 5 + (j - (ls.length - 1) / 2) * 18, l, { size: 14, weight: j === 0 ? 700 : 400, anchor: 'middle' })));
    if (i < 5) o.push(arrow(x + sw + 2, sy + sh / 2, x + sw + sg - 2, sy + sh / 2, { color: C.tealDark, marker: 'ahT', w: 2.5 }));
  });
  // timeline in days
  const x0 = 150, k = 6.8, X = (d) => x0 + d * k, bh = 40;
  const ty = 262;
  [[0, 'stock bought', 'middle'], [30, 'supplier paid', 'middle'], [60, 'goods sold', 'middle'], [105, 'customer pays', 'end']].forEach(([d, s, a]) => {
    o.push(t(a === 'end' ? X(d) + 12 : X(d), 218, s, { size: 14, fill: C.muted, anchor: a }));
    o.push(t(a === 'end' ? X(d) : X(d), 242, String(d), { size: 15, weight: 700, anchor: 'middle' }));
    o.push(line(X(d), 248, X(d), ty - 4, C.ink, 2));
  });
  o.push(t(x0 - 16, 242, 'Day', { size: 14, fill: C.muted, anchor: 'end' }));
  const rows = [
    ['Inventory', 0, inv, C.tealDark, 'Inventory days: 60'],
    ['Receivables', inv, inv + rec, C.blue, 'Receivable days: 45'],
    ['Payables', 0, pay, C.rust, 'Payable days: 30'],
  ];
  rows.forEach(([name, a, b, col, lbl], i) => {
    const y = ty + i * (bh + 12);
    o.push(t(x0 - 12, y + bh / 2 + 6, name, { size: 16, weight: 700, anchor: 'end', fill: C.tealDark }));
    o.push(rect(X(a), y, (b - a) * k, bh, col, col, 2, 6));
    o.push(t(a === 0 ? X(a) + 12 : (X(a) + X(b)) / 2, y + bh / 2 + 6, lbl, { size: 16, weight: 700, anchor: a === 0 ? 'start' : 'middle', fill: '#ffffff' }));
  });
  const by = ty + 3 * (bh + 12) + 26;
  o.push(dash(X(pay), ty + 2 * (bh + 12) + bh, X(pay), by, C.ink, 2));
  o.push(dash(X(inv + rec), ty + (bh + 12) + bh, X(inv + rec), by, C.ink, 2));
  o.push(`<path d="M${X(pay)} ${by - 8} V${by} H${X(cyc + pay)} V${by - 8}" fill="none" stroke="${C.olive}" stroke-width="3.5"/>`);
  o.push(t((X(pay) + X(cyc + pay)) / 2, by + 28, 'Working capital cycle = 60 + 45 − 30 = 75 days', { size: 17, weight: 700, anchor: 'middle', fill: C.olive }));
  return fin('The working capital cycle: Fenn Furniture', o, by + 56, [
    'Cycle length = inventory days + receivable days − payable days.',
    'Inventory: 120,000 ÷ 730,000 × 365 = 60. Payables: 60,000 ÷ 730,000 × 365 = 30.',
    'Receivables: 135,000 ÷ 1,095,000 × 365 = 45.',
  ]);
}

export const figures = [
  { name: '01-cycle', after: '## The working capital cycle', svg: cycle(),
    alt: 'Six stages of the working capital cycle in order: cash paid for materials, materials held as inventory, production, finished goods held, goods sold usually on credit, customer pays and cash returns. Below, a timeline for Fenn Furniture: inventory is held for 60 days, receivables take a further 45 days to be paid, and suppliers are paid after 30 days. The working capital cycle runs from the day suppliers are paid to the day customers pay and is 60 plus 45 minus 30, which is 75 days.',
    caption: 'The six stages of the working capital cycle, and Fenn Furniture\'s 75-day cycle.' },
];
