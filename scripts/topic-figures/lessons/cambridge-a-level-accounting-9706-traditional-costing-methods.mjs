// Figures for Cambridge A Level Accounting 9706, 2.2 Traditional costing methods.
// Numbers are the lesson's own (Halden Job 214, Kelsall Boards reconciliation, Brantwood Kettles, decisions).
import { C, svg, panel, t, arrow } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'cambridge-a-level-accounting-9706-traditional-costing-methods';
const W = 900;
const f0 = (v) => v.toLocaleString('en-GB');

// ---------- 1. Job 214 ----------
function job() {
  const o = [];
  const sc = 700 / 3136, x0 = 100, y = 170, h = 70;
  const segs = [['Direct labour', 1040, C.tealLight, C.tealDark], ['Direct expenses', 240, C.teal, C.tealDark], ['Overheads absorbed', 960, C.cream, C.olive], ['Mark-up 40%', 896, '#f3d9c8', C.rust]];
  let x = x0;
  segs.forEach(([name, v, fill, edge]) => {
    const w = v * sc;
    o.push(rect(x, y, w, h, fill, edge, 3, 4));
    o.push(t(x + w / 2, y + 43, f0(v), { size: 19, weight: 700, anchor: 'middle', fill: edge }));
    x += w;
  });
  // total cost bracket
  const xc = x0 + 2240 * sc;
  o.push(line(x0, y - 18, xc, y - 18, C.ink, 2.5));
  o.push(line(x0, y - 18, x0, y - 6, C.ink, 2.5));
  o.push(line(xc, y - 18, xc, y - 6, C.ink, 2.5));
  o.push(t((x0 + xc) / 2, y - 28, 'Total cost 2,240', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(line(x0, y + h + 18, x0 + 700, y + h + 18, C.rust, 2.5));
  o.push(line(x0 + 700, y + h + 18, x0 + 700, y + h + 6, C.rust, 2.5));
  o.push(line(x0, y + h + 18, x0, y + h + 6, C.rust, 2.5));
  o.push(t(x0 + 350, y + h + 48, 'Price 3,136', { size: 18, weight: 700, anchor: 'middle', fill: C.rust }));
  // legend
  segs.forEach(([name, v, fill, edge], i) => {
    const lx = 100 + (i % 2) * 360, ly = 392 + Math.floor(i / 2) * 34;
    o.push(rect(lx, ly - 16, 22, 18, fill, edge, 2.5, 3));
    o.push(t(lx + 32, ly, name, { size: 16, weight: 700 }));
  });
  o.push(t(100, 350, 'Halden Design, Job 214 ($)', { size: 16, fill: C.muted, weight: 700 }));
  const n = note(50, 470, 800, [
    'Labour: 12 h × 45.00 = 540 plus 20 h × 25.00 = 500. Overheads: 32 h × 30.00 = 960.',
    'Mark-up is a percentage of COST: 40% of 2,240 = 896, so the price is 3,136.',
    ['A 40% margin (on selling price) would give 2,240 ÷ 0.60 = 3,733.33: read which one is asked.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 470 + n.height + 40, 'Costing a service job: collect, absorb, add profit', o.join('\n'));
}

// ---------- 2. Reconciliation ----------
function recon() {
  const o = [];
  const base = 390, lo = 140000, sc = 240 / 35000;
  const Y = (v) => base - (v - lo) * sc;
  o.push(line(60, base, 840, base, C.ink, 3));
  o.push(t(60, base + 26, 'Axis starts at 140,000', { size: 13, fill: C.muted, italic: true }));
  const bars = [
    ['Marginal costing profit', 163000, 163000, lo, C.tealLight, C.tealDark, '163,000'],
    ['Add fixed overhead in closing inventory', 163000, 173500, 163000, C.cream, C.olive, '+10,500'],
    ['Less fixed overhead in opening inventory', 173500, 151000, 151000, '#f3d9c8', C.rust, '−22,500'],
    ['Absorption costing profit', 151000, 151000, lo, C.teal, C.tealDark, '151,000'],
  ];
  bars.forEach(([name, a, b, from, fill, edge, lab], i) => {
    const bx = 90 + i * 190;
    const top = Math.max(a, b), bot = i === 0 || i === 3 ? lo : Math.min(a, b);
    const topv = i === 0 ? 163000 : i === 3 ? 151000 : top;
    o.push(rect(bx, Y(topv), 130, Y(bot) - Y(topv), fill, edge, 3, 4));
    o.push(t(bx + 65, Y(topv) - 10, lab, { size: 19, weight: 700, anchor: 'middle', fill: edge }));
    const words = name.split(' '); let ln = '', yy = base + 50; const lines = [];
    words.forEach((w) => { if ((ln + ' ' + w).trim().length > 18) { lines.push(ln.trim()); ln = w; } else ln += ' ' + w; });
    lines.push(ln.trim());
    lines.forEach((l, k) => o.push(t(bx + 65, yy + k * 20, l, { size: 14, weight: 700, anchor: 'middle' })));
  });
  o.push(t(450, 108, 'Kelsall Boards: from marginal to absorption profit ($)', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  const n = note(50, 520, 800, [
    'Closing 700 × 15 = 10,500 is carried forward; opening 1,500 × 15 = 22,500 is released.',
    'Inventory fell by 800 units, so absorption profit is 800 × 15 = 12,000 lower.',
    ['Start from one profit and adjust only for fixed overhead in inventory.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 520 + n.height + 40, 'Reconciling marginal and absorption profit', o.join('\n'));
}

// ---------- 3. Break-even chart ----------
function bep() {
  const o = [];
  const x0 = 110, y0 = 430, pw = 640, ph = 300;
  const X = (u) => x0 + (u / 12000) * pw;
  const Y = (d) => y0 - (d / 360000) * ph;
  o.push(axes(x0, y0, pw + 40, ph + 30, 'Units sold', 'Revenue and cost ($)'));
  [100000, 200000, 300000].forEach((d) => { o.push(dash(x0, Y(d), x0 + pw, Y(d), C.panelEdge, 1.5)); o.push(t(x0 - 10, Y(d) + 5, f0(d), { size: 13, anchor: 'end', fill: C.muted })); });
  [4000, 8000, 10000, 12000].forEach((u) => o.push(t(X(u), y0 + 22, f0(u), { size: 13, anchor: 'middle', fill: C.muted })));
  o.push(line(X(0), Y(96000), X(12000), Y(96000), C.muted, 2.5));
  o.push(line(X(0), Y(96000), X(12000), Y(312000), C.rust, 3.5));
  o.push(line(X(0), Y(0), X(12000), Y(360000), C.tealDark, 3.5));
  o.push(dash(X(8000), Y(240000), X(8000), y0, C.ink, 2));
  o.push(dot(X(8000), Y(240000), C.mustard, 10));
  o.push(t(X(8000) - 14, Y(240000) - 16, 'Break-even: 8,000 units', { size: 15, weight: 700, anchor: 'end' }));
  o.push(line(X(10000), Y(276000), X(10000), Y(300000), C.ink, 4));
  o.push(dash(X(10000), Y(276000), X(10000), y0, C.ink, 2));
  o.push(t(X(10000) + 24, Y(340000), 'Profit 24,000', { size: 14, weight: 700, anchor: 'end' }));
  o.push(t(X(11300), Y(380000), 'Revenue', { size: 14, weight: 700, fill: C.tealDark }));
  o.push(t(X(12000) - 4, Y(312000) + 42, 'Total cost', { size: 14, weight: 700, anchor: 'end', fill: C.rust }));
  o.push(t(X(4800), Y(96000) - 10, 'Fixed costs 96,000', { size: 14, weight: 700, fill: C.muted }));
  // margin of safety bracket
  o.push(line(X(8000), y0 - 28, X(10000), y0 - 28, C.olive, 3));
  o.push(line(X(8000), y0 - 36, X(8000), y0 - 20, C.olive, 3));
  o.push(line(X(10000), y0 - 36, X(10000), y0 - 20, C.olive, 3));
  o.push(t(X(10000) + 14, y0 - 23, 'Margin of safety 2,000', { size: 14, weight: 700, fill: C.olive }));
  const n = note(50, 500, 800, [
    'Brantwood Kettles: price 30.00, variable cost 18.00, contribution 12.00 (C/S ratio 40%).',
    'Break-even = 96,000 ÷ 12.00 = 8,000 units. At 10,000 units: margin of safety 20%, profit 24,000.',
    ['A price cut to 27.00 makes the revenue line less steep: break-even moves right to 10,667 units.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 500 + n.height + 40, 'Reading a break-even chart', o.join('\n'));
}

// ---------- 4. Decisions ----------
function decisions() {
  const o = [];
  const cards = [
    ['Special order, spare capacity', '1,500 kettles at 21.00', ['Contribution 21.00 − 18.00', '− 0.50 = 2.50 a kettle'], '+3,750', 'Accept', C.tealLight, C.tealDark],
    ['Special order, full capacity', '3,000 kettles at 21.00', ['Order contribution 7,500', 'less lost 1,000 × 12.00 = 12,000'], '−4,500', 'Reject', '#f3d9c8', C.rust],
    ['Closure: garden department', 'Glenmoor Stores', ['Loses contribution 42,000;', 'saves only 15,000 of fixed cost'], '−27,000', 'Keep open', '#f3d9c8', C.rust],
  ];
  cards.forEach(([title, sub, lines, val, verdict, fill, edge], i) => {
    const x = 50 + i * 275, w = 250;
    o.push(rect(x, 110, w, 330, fill, edge, 3.5, 16));
    o.push(t(x + w / 2, 148, title, { size: 16, weight: 700, anchor: 'middle', fill: edge }));
    o.push(t(x + w / 2, 176, sub, { size: 15, anchor: 'middle', fill: C.muted }));
    lines.forEach((l, k) => o.push(t(x + w / 2, 224 + k * 24, l, { size: 14, anchor: 'middle' })));
    o.push(t(x + w / 2, 330, val, { size: 40, weight: 700, anchor: 'middle', fill: edge }));
    o.push(t(x + w / 2, 358, 'effect on profit ($)', { size: 13, anchor: 'middle', fill: C.muted }));
    o.push(rect(x + 50, 380, w - 100, 40, '#ffffff', edge, 2.5, 20));
    o.push(t(x + w / 2, 407, verdict, { size: 18, weight: 700, anchor: 'middle', fill: edge }));
  });
  const n = note(50, 470, 800, [
    'Use contribution and the costs that change; fixed costs that continue are not saved.',
    'With full capacity, count the contribution of normal sales you give up.',
    ['Then add non-financial factors: customers, morale, reputation and the effect on other sales.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 470 + n.height + 40, 'Special orders and closure: judge by contribution', o.join('\n'));
}

export const figures = [
  { name: '01-job-cost-build-up', after: '## 1. Job costing in a service business', svg: job(),
    alt: 'Stacked bar for Halden Design Job 214: direct labour 1,040, direct expenses 240 and overheads absorbed 960 make a total cost of 2,240; a 40 percent mark-up of 896 gives a price of 3,136.',
    caption: 'A service job is costed like a product: direct costs, overheads, then profit.' },
  { name: '02-profit-reconciliation', after: '## 3. Absorption and marginal profit statements with opening inventory', svg: recon(),
    alt: 'Waterfall chart reconciling Kelsall Boards profit: marginal costing profit of 163,000, plus 10,500 of fixed overhead in closing inventory, less 22,500 in opening inventory, gives absorption costing profit of 151,000.',
    caption: 'Adjust marginal profit only for fixed overhead in opening and closing inventory.' },
  { name: '03-break-even-chart', after: '## 4. Cost–volume–profit analysis and price changes', svg: bep(),
    alt: 'Break-even chart for Brantwood Kettles with revenue, total cost and fixed cost of 96,000. The lines meet at 8,000 units. At planned sales of 10,000 units the margin of safety is 2,000 units and the profit is 24,000.',
    caption: 'Break-even at 8,000 units; margin of safety 2,000 units at planned sales.' },
  { name: '04-special-orders-and-closure', after: '## 5. Special orders and closure', svg: decisions(),
    alt: 'Three decisions judged by contribution: a special order of 1,500 kettles with spare capacity adds 3,750 to profit, so accept; a 3,000 kettle order at full capacity reduces profit by 4,500, so reject; closing the Glenmoor garden department reduces profit by 27,000, so keep it open.',
    caption: 'Judge special orders and closures by the contribution that changes.' },
];
