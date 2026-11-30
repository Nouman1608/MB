// Figures for Edexcel IAL Business YBS11, Resource management (2.3.4).
// Numbers are the lesson's own: bakery flour max 600, buffer 150, use 50 a day, lead time 4 days;
// Ardfield March 18,000 units / 600 hours / $90,000, April 21,000 / 640 / $99,750;
// factory capacity 25,000, output 20,000 -> 24,500, fixed costs $50,000.
import { C, svg, t } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'edexcel-a-level-business-ybs11-resource-management';
const W = 900;

// ---------- 1. Inventory control diagram ----------
function inventory() {
  const o = [];
  const x0 = 110, base = 410, dx = 33, ky = 0.45;
  const X = (d) => x0 + d * dx, Y = (kg) => base - kg * ky;
  o.push(axes(x0, base, 620, 290, 'Days', 'Inventory (kg)'));
  [[600, 'Maximum 600', C.tealDark], [350, 'Reorder level 350', C.rust], [150, 'Buffer 150', C.olive]].forEach(([kg, lab, col]) => {
    o.push(`<line x1="${x0}" y1="${Y(kg)}" x2="${X(18) + 10}" y2="${Y(kg)}" stroke="${col}" stroke-width="2" stroke-dasharray="6 6"/>`);
    o.push(t(X(18) + 18, Y(kg) + 5, lab, { size: 14, weight: 700, fill: col }));
  });
  o.push(line(X(0), Y(600), X(5), Y(350), C.ink, 4), line(X(5), Y(350), X(9), Y(150), C.ink, 4));
  o.push(dash(X(9), Y(150), X(9), Y(600), C.ink, 2));
  o.push(line(X(9), Y(600), X(14), Y(350), C.ink, 4), line(X(14), Y(350), X(18), Y(150), C.ink, 4));
  o.push(dot(X(5), Y(350), C.mustard), dot(X(9), Y(150), C.tealLight), dot(X(14), Y(350), C.mustard));
  o.push(t(X(5) + 14, Y(350) - 14, 'order placed', { size: 15, weight: 700 }));
  o.push(t(X(9) + 12, Y(150) + 28, 'delivery arrives: +450', { size: 15, weight: 700 }));
  [0, 5, 9, 14, 18].forEach((d) => o.push(t(X(d), base + 22, String(d), { size: 14, anchor: 'middle', fill: C.muted })));
  const n = note(50, 470, 800, [
    'Reorder level = buffer 150 + usage in lead time (50 × 4 = 200) = 350 kg.',
    'Order quantity = 600 − 150 = 450 kg. Time between orders = 450 ÷ 50 = 9 days.',
    ['Stock falls 50 kg a day, reaches the buffer as the delivery lands, then jumps back to 600.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 470 + n.height + 40, 'Inventory control diagram: the bakery’s flour', o.join('\n'));
}

// ---------- 2. Productivity and efficiency ----------
function productivity() {
  const o = [];
  const zx = 330, sc = 18;
  o.push(t(450, 108, 'Ardfield Plastics: change from March to April', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(line(zx, 125, zx, 395, C.ink, 3));
  const rows = [
    ['Output', '18,000 → 21,000 units', 16.7, '+16.7%', C.cream, C.olive],
    ['Labour hours', '600 → 640 hours', 6.7, '+6.7%', C.cream, C.olive],
    ['Productivity', '30 → 32.8 units per hour', 9.4, '+9.4%', C.tealLight, C.tealDark],
    ['Average cost', '$5.00 → $4.75 per unit', -5, '−5%', C.tealLight, C.tealDark],
  ];
  rows.forEach(([name, sub, v, lab, fill, edge], i) => {
    const y = 135 + i * 66;
    o.push(t(50, y + 22, name, { size: 19, weight: 700 }));
    o.push(t(50, y + 42, sub, { size: 13, fill: C.muted }));
    const w = Math.abs(v) * sc;
    o.push(rect(v >= 0 ? zx : zx - w, y, w, 46, fill, edge, 3, 4));
    if (v >= 0) o.push(t(zx + w + 12, y + 31, lab, { size: 22, weight: 700, fill: edge }));
    else o.push(t(zx - w / 2, y + 31, lab, { size: 22, weight: 700, anchor: 'middle', fill: edge }));
  });
  const n = note(50, 420, 800, [
    'Productivity: 18,000 ÷ 600 = 30; 21,000 ÷ 640 = 32.8 units per hour (+9.4%).',
    'Average cost: 90,000 ÷ 18,000 = $5.00; 99,750 ÷ 21,000 = $4.75 (−5%).',
    ['Output rose faster than hours, so productivity rose; falling unit cost shows greater efficiency.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 420 + n.height + 40, 'Productivity versus efficiency', o.join('\n'));
}

// ---------- 3. Capacity utilisation ----------
function capacity() {
  const o = [];
  const x0 = 180, w = 600;
  const rows = [
    ['Now', 20000, '80%', '50,000 ÷ 20,000 = $2.50 fixed cost per unit', 120],
    ['New order', 24500, '98%', '50,000 ÷ 24,500 = $2.04 fixed cost per unit', 260],
  ];
  o.push(t(450, 100, 'Maximum possible output: 25,000 units a month', { size: 19, weight: 700, anchor: 'middle' }));
  rows.forEach(([name, out, pct, fc, y], i) => {
    o.push(t(60, y + 42, name, { size: 20, weight: 700 }));
    o.push(rect(x0, y, w, 64, '#eef1f1', C.muted, 3, 6));
    o.push(rect(x0, y, (w * out) / 25000, 64, i ? C.tealLight : C.cream, i ? C.tealDark : C.olive, 3, 6));
    o.push(t(x0 + 20, y + 41, `${pct}  (${out.toLocaleString('en-GB')} units)`, { size: 22, weight: 700 }));
    if (i === 0) o.push(t(x0 + w - 14, y + 40, 'spare capacity', { size: 15, anchor: 'end', fill: C.muted }));
    o.push(t(x0, y + 94, fc, { size: 17, weight: 700, fill: i ? C.tealDark : C.olive }));
  });
  const n = note(50, 400, 800, [
    'Capacity utilisation = current output ÷ maximum possible output × 100.',
    'Spreading the $50,000 fixed costs over more units saves $0.46 a unit.',
    ['Near 100% leaves no room for a surge: expect overtime, breakdowns and late deliveries.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 400 + n.height + 40, 'Capacity utilisation: 80% to 98%', o.join('\n'));
}

// ---------- 4. Methods of production ----------
function methods() {
  const o = [];
  const cards = [
    ['Job', 'One item made to a customer’s order', 'wedding dress, bridge', 'slow; skilled labour; high unit cost', C.cream, C.olive],
    ['Batch', 'A group of identical items, then reset', 'loaves, paint colours, clothing ranges', 'machines idle between batches', C.tealLight, C.tealDark],
    ['Flow', 'Continuous production of a standard product', 'cars, bottled drinks, tinned food', 'high capital cost; inflexible', '#dfe9f6', C.blue],
    ['Cell', 'Small teams each make a complete part', 'electronics assembly, furniture parts', 'needs multi-skilled, trained staff', '#f3d9c8', C.rust],
  ];
  cards.forEach(([name, means, suits, weak, fill, edge], i) => {
    const x = 50 + (i % 2) * 410, y = 95 + Math.floor(i / 2) * 170;
    o.push(rect(x, y, 390, 150, fill, edge, 3.5, 16));
    o.push(t(x + 20, y + 38, name, { size: 26, weight: 700, fill: edge }));
    o.push(t(x + 20, y + 68, means, { size: 16, weight: 700 }));
    o.push(t(x + 20, y + 100, `Suits: ${suits}`, { size: 15 }));
    o.push(t(x + 20, y + 128, `Weakness: ${weak}`, { size: 15 }));
  });
  const n = note(50, 450, 800, [
    'The choice depends on demand and variety.',
    'Flow gives the lowest unit cost but needs high, steady demand.',
    'Job gives the highest price per item but little scale.',
    ['Cell production is a halfway house: more flexibility and staff involvement.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 450 + n.height + 40, 'Four methods of production', o.join('\n'));
}

export const figures = [
  { name: '01-methods-of-production', after: '## Methods of production', svg: methods(),
    alt: 'Four cards: job production (one item to order; slow, high unit cost), batch (groups of identical items; machines idle between batches), flow (continuous standard product; high capital cost, inflexible) and cell (small teams making a complete part; needs multi-skilled staff).',
    caption: 'The four methods of production and where each fits.' },
  { name: '02-productivity-efficiency', after: '## Efficiency', svg: productivity(),
    alt: 'Bar chart of changes from March to April at Ardfield Plastics. Output up 16.7 percent, labour hours up 6.7 percent, productivity up 9.4 percent from 30 to 32.8 units per hour, and average cost down 5 percent from 5.00 to 4.75 dollars.',
    caption: 'Output grew faster than hours, so productivity rose and average cost fell.' },
  { name: '03-capacity-utilisation', after: '## Capacity utilisation', svg: capacity(),
    alt: 'Two bars against a maximum output of 25,000 units. Output of 20,000 is 80 percent utilisation with fixed cost of 2.50 dollars per unit; output of 24,500 is 98 percent with fixed cost of 2.04 dollars per unit.',
    caption: 'Higher utilisation spreads fixed costs over more units.' },
  { name: '04-inventory-control-diagram', after: '## Inventory control', svg: inventory(),
    alt: 'Inventory control diagram for a bakery. Flour falls from the 600 kg maximum at 50 kg a day, an order is placed at the 350 kg reorder level on day 5, the delivery arrives on day 9 as stock reaches the 150 kg buffer, and stock jumps back to 600 kg.',
    caption: 'Reorder level 350 kg, buffer 150 kg, maximum 600 kg.' },
];
