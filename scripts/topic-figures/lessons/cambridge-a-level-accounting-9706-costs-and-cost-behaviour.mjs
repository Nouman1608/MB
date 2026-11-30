// Figures for Cambridge A Level Accounting 9706, 2.1 Costs and cost behaviour.
// All numbers are the lesson's own (Fenwick Lamps cost card, Ardley Plastics high-low, FIFO/AVCO, JIT).
import { C, svg, t, arrow } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'cambridge-a-level-accounting-9706-costs-and-cost-behaviour';
const W = 900;
const f2 = (v) => v.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const f0 = (v) => v.toLocaleString('en-GB');

// ---------- 1. Cost ladder ----------
function ladder() {
  const o = [];
  const rows = [
    ['Direct materials 6.40 + 3.10', '9.50', C.tealLight, C.tealDark],
    ['Direct labour 0.75 h × 16.00', '12.00', C.tealLight, C.tealDark],
    ['Direct expense (royalty)', '1.50', C.tealLight, C.tealDark],
    ['PRIME COST', '23.00', C.teal, C.tealDark, true],
    ['Production overhead 0.75 × 8.00', '6.00', C.cream, C.olive],
    ['PRODUCTION COST', '29.00', C.mustard, C.olive, true],
    ['Non-production overheads', '4.50', C.cream, C.olive],
    ['TOTAL COST', '33.50', C.mustard, C.olive, true],
    ['Mark-up 20%', '6.70', '#f3d9c8', C.rust],
    ['SELLING PRICE', '40.20', '#e8b896', C.rust, true],
  ];
  let y = 110;
  rows.forEach(([lab, val, fill, edge, bold]) => {
    const h = bold ? 40 : 34;
    o.push(rect(60, y, 560, h, fill, edge, bold ? 3.5 : 2.5, 8));
    o.push(t(80, y + h / 2 + 6, lab, { size: bold ? 18 : 16, weight: bold ? 700 : 400 }));
    o.push(t(600, y + h / 2 + 6, val, { size: bold ? 20 : 17, weight: 700, anchor: 'end', fill: edge }));
    y += h + 6;
  });
  o.push(t(740, 150, 'Per lamp, $', { size: 16, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(arrow(740, 330, 740, 175, { color: C.tealDark, marker: 'ahT', w: 3.5 }));
  o.push(t(740, 360, 'Each layer adds', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(t(740, 380, 'the next cost', { size: 15, anchor: 'middle', fill: C.muted }));
  const n = note(50, y + 14, 800, [
    'Fenwick Lamps builds the price up: cost elements, then layers of overhead, then mark-up.',
    'Closing inventory of lamps is valued at production cost (29.00), not total cost.',
    ['Selling and administration costs do not belong to unsold goods.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, y + 14 + n.height + 40, 'Building a cost: prime, production and total cost', o.join('\n'));
}

// ---------- 2. High-low method ----------
function highLow() {
  const o = [];
  const x0 = 110, y0 = 400, pw = 640, ph = 270;
  const X = (h) => x0 + ((h - 1000) / 1800) * pw;
  const Y = (c) => y0 - ((c - 7000) / 6000) * ph;
  o.push(axes(x0, y0, pw + 40, ph + 20, 'Machine hours', 'Cost ($)'));
  [8000, 10000, 12000].forEach((c) => {
    o.push(dash(x0, Y(c), x0 + pw, Y(c), C.panelEdge, 1.5));
    o.push(t(x0 - 10, Y(c) + 5, f0(c), { size: 13, anchor: 'end', fill: C.muted }));
  });
  [1200, 1800, 2200, 2600].forEach((h) => o.push(t(X(h), y0 + 20, f0(h), { size: 13, anchor: 'middle', fill: C.muted })));
  // line through March and February: cost = 4,900 + 2.80 h
  o.push(line(X(1000), Y(4900 + 2.8 * 1000), X(2600), Y(4900 + 2.8 * 2600), C.tealDark, 3.5));
  const pts = [[1800, 9940, C.mustard], [2600, 12180, C.tealDark], [1200, 8260, C.tealDark], [2200, 12400, C.rust]];
  pts.forEach(([h, c, fill]) => o.push(dot(X(h), Y(c), fill, 10)));
  o.push(t(X(1800) + 16, Y(9940) + 24, 'Jan 9,940 (on the line)', { size: 14, weight: 700 }));
  o.push(t(X(2600) + 18, Y(12180) + 5, 'Feb 12,180 (high)', { size: 14, weight: 700, fill: C.tealDark }));
  o.push(t(X(1200) + 16, Y(8260) + 24, 'Mar 8,260 (low)', { size: 14, weight: 700, fill: C.tealDark }));
  o.push(t(X(2200) - 14, Y(12400) - 8, 'Apr 12,400 (one-off repair)', { size: 14, weight: 700, anchor: 'end', fill: C.rust }));
  o.push(t(X(1950), Y(7600), 'Line: 4,900 + 2.80 per hour', { size: 14, weight: 700, fill: C.tealDark }));
  const n = note(50, 470, 800, [
    'Use the highest and lowest ACTIVITY (Feb and Mar), not the highest and lowest cost.',
    'Variable cost = (12,180 − 8,260) ÷ (2,600 − 1,200) = 2.80 an hour; fixed = 4,900 a month.',
    'Forecast at 2,000 hours: 4,900 + 5,600 = 10,500. April would be predicted at 11,060, so it is unusual.',
  ]);
  o.push(n.svg);
  return svg(W, 470 + n.height + 40, 'High-low method: Ardley Plastics machine maintenance', o.join('\n'));
}

// ---------- 3. FIFO and AVCO ----------
function inventory() {
  const o = [];
  const methods = [['FIFO', 960, 3430, C.tealLight, C.tealDark], ['Perpetual AVCO', 991.5, 3461.5, C.cream, C.olive], ['Periodic AVCO', 1016, 3486, '#f3d9c8', C.rust]];
  const base = 360;
  o.push(line(60, base, 840, base, C.ink, 3));
  o.push(t(450, 108, 'Falling prices: 120 units left, 630 units issued for 8,820', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  methods.forEach(([name, inv, gp, fill, edge], i) => {
    const gx = 90 + i * 260;
    const h1 = (inv - 900) * 1.6;
    o.push(rect(gx, base - h1, 100, h1, fill, edge, 3, 4));
    o.push(t(gx + 50, base - h1 - 10, f2(inv), { size: 17, weight: 700, anchor: 'middle', fill: edge }));
    o.push(t(gx + 50, base + 22, 'closing inventory', { size: 13, anchor: 'middle', fill: C.muted }));
    const h2 = (gp - 3350) * 1.2 + 20;
    o.push(rect(gx + 110, base - h2, 100, h2, '#ffffff', edge, 3, 4));
    o.push(t(gx + 160, base - h2 - 10, gp % 1 ? f2(gp) : f0(gp), { size: 17, weight: 700, anchor: 'middle', fill: edge }));
    o.push(t(gx + 160, base + 22, 'gross profit', { size: 13, anchor: 'middle', fill: C.muted }));
    o.push(t(gx + 105, base + 54, name, { size: 20, weight: 700, anchor: 'middle' }));
  });
  o.push(t(60, 440, 'Bars start from a shortened baseline so the differences are visible.', { size: 13, fill: C.muted, italic: true }));
  const n = note(50, 465, 800, [
    'Goods available: 6,350 for 750 units. FIFO closing inventory is the newest 120 units × 8.00.',
    'Perpetual AVCO recalculates the average after every receipt (8.70, then 8.2625).',
    ['With falling prices FIFO gives the lowest inventory and lowest profit: the reverse of rising prices.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 465 + n.height + 40, 'FIFO against AVCO with falling prices', o.join('\n'));
}

// ---------- 4. JIT decision ----------
function jit() {
  const o = [];
  const base = 290, sc = 200 / 12000;
  const bars = [['Holding cost saved', 6300, 'up', C.tealLight, C.tealDark], ['Bulk discount lost', 12000, 'down', '#f3d9c8', C.rust], ['Extra delivery', 3000, 'down', '#f3d9c8', C.rust]];
  o.push(t(450, 100, 'Should Ardley adopt JIT? Effect on profit each year ($)', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(line(60, base, 840, base, C.ink, 2.5));
  let level = 0;
  bars.forEach(([name, v, dir, fill, edge], i) => {
    const bx = 100 + i * 180;
    const to = dir === 'up' ? level + v : level - v;
    const yA = base - level * sc, yB = base - to * sc;
    o.push(rect(bx, Math.min(yA, yB), 120, Math.abs(yA - yB), fill, edge, 3, 4));
    o.push(t(bx + 60, dir === 'up' ? yB - 10 : Math.max(yA, yB) + 24, (dir === 'up' ? '+' : '−') + f0(v), { size: 19, weight: 700, anchor: 'middle', fill: edge }));
    o.push(t(bx + 60, 500, name, { size: 15, weight: 700, anchor: 'middle' }));
    level = to;
  });
  const bx = 100 + 3 * 180;
  o.push(rect(bx, base, 120, 8700 * sc, '#e8b896', C.rust, 3.5, 4));
  o.push(t(bx + 60, base + 8700 * sc + 26, '−8,700', { size: 21, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(bx + 60, 500, 'Net effect', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(t(70, base - 8, '0', { size: 13, fill: C.muted }));
  const n = note(50, 530, 800, [
    'Holding cost: 8,000 × 5.00 × 18% = 7,200 now; 1,000 × 5.00 × 18% = 900 under JIT.',
    'Lost discount: 120,000 × 5.00 × 2% = 12,000. Net: 6,300 − 12,000 − 3,000 = 8,700 worse.',
    ['On these figures do not adopt JIT, then weigh space, obsolete stock and supplier reliability.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 530 + n.height + 40, 'Just in time: weighing the savings and the costs', o.join('\n'));
}

export const figures = [
  { name: '01-cost-ladder', after: '## 1. Building a cost from its elements', svg: ladder(),
    alt: 'Cost build-up for a Fenwick Lamps desk lamp: direct materials 9.50, direct labour 12.00 and direct expense 1.50 make prime cost 23.00; production overhead 6.00 gives production cost 29.00; non-production overheads 4.50 give total cost 33.50; a 20 percent mark-up of 6.70 gives a selling price of 40.20.',
    caption: 'Prime cost, production cost and total cost build up in layers.' },
  { name: '02-high-low', after: '## 2. Cost behaviour and the high-low method', svg: highLow(),
    alt: 'Scatter graph of machine hours against maintenance cost for four months. A line through February (2,600 hours, 12,180) and March (1,200 hours, 8,260) gives variable cost of 2.80 an hour and fixed cost of 4,900. January lies on the line; April, at 12,400, lies above it because of a one-off repair.',
    caption: 'High-low uses the highest and lowest activity, not the highest and lowest cost.' },
  { name: '03-fifo-avco', after: '## 4. Accounting for materials and valuing inventory', svg: inventory(),
    alt: 'Bar chart comparing inventory methods when prices fall. Closing inventory is 960 under FIFO, 991.50 under perpetual AVCO and 1,016 under periodic AVCO; gross profit is 3,430, 3,461.50 and 3,486 respectively.',
    caption: 'With falling prices, FIFO gives the lowest closing inventory and profit.' },
  { name: '04-jit-decision', after: '## 5. Just in time (JIT)', svg: jit(),
    alt: 'Waterfall chart of the yearly effect of adopting just in time: holding cost saved 6,300, bulk discount lost 12,000 and extra delivery 3,000, giving a net effect of 8,700 worse each year.',
    caption: 'The holding-cost saving does not cover the lost discount and extra delivery.' },
];
