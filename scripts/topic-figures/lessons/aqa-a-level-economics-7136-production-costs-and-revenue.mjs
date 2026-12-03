// Figures for AQA A Level Economics 7136, Production, costs and revenue.
// Uses only the lesson's invented print workshop table (fixed cost 200, worker 100 a day) and its revenue table.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

const W = 900;
const tx = (x, y, s, col = C.ink, size = 16, anchor = 'start', weight = 700) => t(x, y, s, { size, weight, fill: col, anchor });
const poly = (pts, col, w = 4, da = '') => path('M' + pts.map((p) => p.join(',')).join(' L'), { stroke: col, w, extra: da ? `stroke-dasharray="${da}"` : '' });
const finish = (title, y, o, ls, sub) => {
  const n = note(50, y, 800, ls);
  o.push(n.svg);
  return svg(W, Math.ceil(y + n.height + 40), title, o.join('\n'), sub);
};
const TEAL = { fill: C.tealDark };

export const slug = 'aqa-a-level-economics-7136-production-costs-and-revenue';

// Workshop table: output, ATC, MC
const ATC = [[20, 15], [50, 8], [90, 5.56], [120, 5], [140, 5], [150, 5.33]];
const MC = [[20, 5], [50, 3.33], [90, 2.5], [120, 3.33], [140, 5], [150, 10]];

// ---------- 1. Cost curves ----------
function costs() {
  const o = [];
  const X = (q) => 110 + q * 4, Y = (c) => 450 - c * 20;
  o.push(axes(110, 450, 680, 330, 'Output (posters a day)', 'Cost per poster'));
  [20, 50, 90, 120, 140, 150].forEach((q) => o.push(tx(X(q), 472, String(q), C.muted, 13, 'middle', 400)));
  [5, 10, 15].forEach((c) => o.push(tx(100, Y(c) + 5, String(c), C.muted, 14, 'end', 400)));
  
  o.push(poly(ATC.map(([q, c]) => [X(q), Y(c)]), C.blue, 4));
  o.push(poly(MC.map(([q, c]) => [X(q), Y(c)]), C.rust, 4));
  ATC.forEach(([q, c]) => o.push(dot(X(q), Y(c), C.blue, 5)));
  MC.forEach(([q, c]) => o.push(dot(X(q), Y(c), C.rust, 5)));
  o.push(tx(X(20) + 12, Y(15) + 4, 'ATC', C.blue, 18));
  o.push(tx(X(150) + 12, Y(10) + 5, 'MC', C.rust, 18));
  o.push(tx(X(112), Y(8), 'ATC lowest: 5.00', C.ink, 15, 'middle'));
  o.push(tx(X(112), Y(8) + 19, 'between 120 and 140 posters', C.ink, 14, 'middle', 400));
  o.push(arrow(X(125), Y(8) + 28, X(130), Y(5) - 12, { color: C.ink, w: 2 }));
  o.push(tx(X(20) + 4, Y(5) + 30, 'MC', C.rust, 14));
  return finish('Print workshop: MC and average total cost', 520, o, [
    'Fixed cost 200 a day; each worker costs 100 a day, so MC = 100 ÷ marginal product.',
    'MC is below ATC at 120 posters (ATC falling) and above it at 150 (ATC rising).',
    ['MC cuts ATC at the minimum of ATC. Points are the lesson table; lines join them.', TEAL],
  ]);
}

// ---------- 2. Marginal product and marginal cost ----------
function product() {
  const o = [];
  const MP = [20, 30, 40, 30, 20, 10], MCs = ['5.00', '3.33', '2.50', '3.33', '5.00', '10.00'];
  const base = 400, sc = 5.5;
  o.push(line(60, base, 840, base, C.ink, 2.5));
  MP.forEach((v, i) => {
    const x = 90 + i * 125, col = i < 3 ? C.tealDark : C.rust;
    o.push(rect(x, base - v * sc, 90, v * sc, col, C.ink, 2.5, 0));
    o.push(tx(x + 45, base - v * sc - 10, String(v), C.ink, 20, 'middle'));
    o.push(tx(x + 45, base + 24, 'Worker ' + (i + 1), C.ink, 14, 'middle', 400));
    o.push(tx(x + 45, base + 50, 'MC ' + MCs[i], col, 15, 'middle'));
  });
  o.push(tx(60, 135, 'Marginal product (posters added by each worker)', C.ink, 17));
  o.push(tx(215, 175, 'Specialising around the press:', C.tealDark, 15, 'middle'));
  o.push(tx(215, 195, 'marginal product rises', C.tealDark, 15, 'middle'));
  o.push(tx(640, 175, 'From the fourth worker: diminishing returns,', C.rust, 15, 'middle'));
  o.push(tx(640, 195, 'marginal product falls and MC rises', C.rust, 15, 'middle'));
  return finish('Print workshop: diminishing returns', 520, o, [
    'With the press fixed, extra workers have less capital each.',
    'As marginal product falls, marginal cost rises: the MC curve mirrors the marginal product curve.',
    ['This is the short run: at least one factor, the press, is fixed.', TEAL],
  ]);
}

// ---------- 3. AR, MR and TR ----------
function revenue() {
  const o = [];
  const X = (q) => 110 + q * 90, Y = (p) => 450 - p * 28;
  o.push(axes(110, 450, 640, 330, 'Quantity', 'Price, AR, MR'));
  [1, 2, 3, 4, 5, 6].forEach((q) => o.push(tx(X(q), 472, String(q), C.muted, 14, 'middle', 400)));
  [2, 4, 6, 8, 10].forEach((p) => o.push(tx(100, Y(p) + 5, String(p), C.muted, 14, 'end', 400)));
  const AR = [[1, 10], [2, 9], [3, 8], [4, 7], [5, 6], [6, 5]], MRs = [[1, 10], [2, 8], [3, 6], [4, 4], [5, 2], [6, 0]];
  o.push(poly(AR.map(([q, p]) => [X(q), Y(p)]), C.blue, 4));
  o.push(poly(MRs.map(([q, p]) => [X(q), Y(p)]), C.rust, 4));
  AR.forEach(([q, p]) => o.push(dot(X(q), Y(p), C.blue, 5)));
  MRs.forEach(([q, p]) => o.push(dot(X(q), Y(p), C.rust, 5)));
  o.push(tx(X(6) + 12, Y(5) + 5, 'AR = demand', C.blue, 17));
  o.push(tx(X(4) + 18, Y(4) + 6, 'MR', C.rust, 17));
  o.push(dot(X(6), Y(0), C.mustard, 9));
  o.push(tx(X(6) + 22, Y(0) - 52, 'MR = 0: TR is at its', C.ink, 15));
  o.push(tx(X(6) + 22, Y(0) - 33, 'maximum of 30', C.ink, 15));
  return finish('A firm with market power: AR, MR and TR', 515, o, [
    'AR = TR ÷ Q = price, so AR is the firm\'s demand curve.',
    'MR is below AR: to sell one more unit the firm cuts the price on all units, not just the extra one.',
    ['TR rises while MR is positive, is highest where MR = 0 (6 units here), and falls when MR is negative.', TEAL],
  ]);
}

// ---------- 4. Profit at a price of 6.00 ----------
function profit() {
  const o = [];
  const X = (q) => 110 + q * 2.6, Y = (c) => 440 - c * 26;
  o.push(axes(110, 440, 440, 300, 'Output (posters a day)', 'Cost or price'));
  [120, 140, 150].forEach((q) => o.push(tx(X(q), 462, String(q), C.muted, 13, 'middle', 400)));
  [5, 6, 10].forEach((c) => o.push(tx(100, Y(c) + 5, String(c), C.muted, 14, 'end', 400)));
  o.push(poly([[X(0), Y(6)], [X(160), Y(6)]], C.tealDark, 3.5, '10 6'));
  o.push(tx(X(2) + 4, Y(6) - 10, 'Price = MR = 6.00', C.tealDark, 15));
  o.push(poly(MC.map(([q, c]) => [X(q), Y(c)]), C.rust, 4));
  MC.forEach(([q, c]) => o.push(dot(X(q), Y(c), C.rust, 5)));
  o.push(tx(X(90), Y(2.5) + 30, 'MC', C.rust, 17, 'middle'));
  o.push(dash(X(140), Y(5), X(140), 440, C.ink, 1.5));
  o.push(dot(X(140), Y(5), C.mustard, 8));
  o.push(tx(X(140) + 14, Y(5) + 34, '5th worker:', C.ink, 14));
  o.push(tx(X(140) + 14, Y(5) + 52, 'MC 5.00 &lt; 6.00', C.ink, 14));
  o.push(tx(X(150) - 12, Y(10) - 6, '6th worker: MC 10.00 &gt; 6.00', C.ink, 14, 'end'));
  o.push(panel(640, 150, 235, 205));
  o.push(tx(654, 182, 'Price 6.00', C.ink, 16));
  const cols = [[654, 'start', 'Output'], [752, 'end', 'TR'], [805, 'end', 'TC'], [860, 'end', 'Profit']];
  cols.forEach(([x, a, s]) => o.push(tx(x, 212, s, C.muted, 14, a)));
  [['120', '720', '600', '120'], ['140', '840', '700', '140'], ['150', '900', '800', '100']].forEach((r, i) => {
    const hi = i === 1;
    r.forEach((s, j) => o.push(tx(cols[j][0], 245 + i * 32, s, hi && j === 3 ? C.tealDark : C.ink, 16, cols[j][1], hi && j === 3 ? 700 : 400)));
  });
  o.push(tx(654, 335, 'Highest profit at 140', C.tealDark, 14));
  return finish('Print workshop: choosing output at a price of 6.00', 505, o, [
    'Profit = TR − TC, and TC is assumed to include normal profit.',
    '5th worker: adds 20 posters at MC 5.00, below the price of 6.00, so profit rises.',
    ['6th worker: adds 10 posters at 10.00, above the price, so profit falls (MC = MR reasoning).', TEAL],
  ]);
}

export const figures = [
  { name: '01-cost-curves', after: '## Worked example: a print workshop (invented)', svg: costs(),
    alt: 'Graph of the print workshop with output on the horizontal axis and cost per poster on the vertical axis. Average total cost falls from 15.00 at 20 posters to a lowest value of 5.00 between 120 and 140 posters and then rises to 5.33 at 150. Marginal cost falls to 2.50 at 90 posters then rises to 5.00 at 140 and 10.00 at 150, cutting average total cost at its minimum.',
    caption: 'Marginal cost cuts average total cost at its minimum.' },
  { name: '02-diminishing-returns', after: '## Worked example: a print workshop (invented)', svg: product(),
    alt: 'Bar chart of marginal product for six workers at the print workshop: 20, 30, 40, 30, 20 and 10 posters. Marginal product rises for the first three workers and falls from the fourth, which is diminishing returns. Marginal cost under the bars is 5.00, 3.33, 2.50, 3.33, 5.00 and 10.00.',
    caption: 'Falling marginal product from the fourth worker means rising marginal cost.' },
  { name: '03-ar-mr-tr', after: '## Revenue', svg: revenue(),
    alt: 'Graph of average revenue and marginal revenue for a firm with market power. Average revenue falls from 10 at 1 unit to 5 at 6 units. Marginal revenue falls from 10 to 0 at 6 units, always below average revenue. Total revenue is at its maximum of 30 where marginal revenue is zero.',
    caption: 'MR lies below AR, and total revenue is highest where MR = 0.' },
  { name: '04-profit-at-price-6', after: '## Profit', svg: profit(),
    alt: 'Graph of the print workshop marginal cost with a price line at 6.00. At 140 posters marginal cost is 5.00, below the price, so the fifth worker adds to profit. The sixth worker adds posters at a marginal cost of 10.00, above the price, and reduces profit. A table shows profit of 120 at 120 posters, 140 at 140 posters and 100 at 150 posters.',
    caption: 'At a price of 6.00, profit is highest at 140 posters.' },
];
