// Figures for OCR A Level Economics H460, Business objectives. All numbers are the lesson's own (Kestrel Kitchens table).
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

const W = 900;
const poly = (pts, col, w = 4, da = '') => path('M' + pts.map((p) => p.join(',')).join(' L'), { stroke: col, w, extra: da ? `stroke-dasharray="${da}"` : '' });
const tx = (x, y, s, col = C.ink, size = 16, anchor = 'start', weight = 700) => t(x, y, s, { size, weight, fill: col, anchor });
const finish = (title, y, o, lines, sub) => {
  const n = note(50, y, 800, lines);
  o.push(n.svg);
  return svg(W, Math.ceil(y + n.height + 40), title, o.join('\n'), sub);
};

export const slug = 'ocr-a-level-economics-h460-business-objectives';
const TEAL = { fill: C.tealDark };

// ---------- 1. AC and MC ----------
function costs() {
  const o = [];
  const X = (q) => 130 + (q - 1) * 70, Y = (v) => 400 - v * 9;
  const AC = [30, 17, 13, 11.5, 11, 11, 11.43, 12.25, 13.22, 14.3];
  const MC = [6, 4, 5, 7, 9, 11, 14, 18, 21, 24];
  [10, 20, 30].forEach((v) => { o.push(dash(100, Y(v), 820, Y(v), C.panelEdge, 1.5)); o.push(tx(92, Y(v) + 5, String(v), C.muted, 14, 'end', 400)); });
  o.push(tx(92, 405, '0', C.muted, 14, 'end', 400));
  o.push(axes(100, 400, 720, 290, 'Output Q (thousand meals a week)', 'Cost (£ thousand)'));
  for (let q = 1; q <= 10; q++) o.push(tx(X(q), 424, String(q), C.muted, 14, 'middle', 400));
  o.push(poly(AC.map((v, i) => [X(i + 1), Y(v)]), C.blue));
  o.push(poly(MC.map((v, i) => [X(i + 1), Y(v)]), C.rust));
  AC.forEach((v, i) => o.push(dot(X(i + 1), Y(v), C.blue, 5)));
  MC.forEach((v, i) => o.push(dot(X(i + 1), Y(v), C.rust, 5)));
  o.push(tx(150, 124, 'AC', C.blue, 18));
  o.push(tx(772, 190, 'MC', C.rust, 18));
  o.push(tx(772, 276, 'AC', C.blue, 18));
  o.push(arrow(445, 372, 445, 312, { color: C.ink, w: 2.5 }));
  o.push(tx(445, 392, 'AC lowest: 11.00, between outputs 5 and 6', C.ink, 15, 'middle'));
  return finish('Kestrel Kitchens: average and marginal cost', 450, o, [
    'Fixed costs are 24 a week. MC falls from 6 to 4, then rises.',
    'Diminishing returns raise MC from the third thousand meals onwards.',
    ['AC falls while MC is below it and rises once MC is above it.', TEAL],
  ]);
}

// ---------- 2. AR and MR ----------
function revenue() {
  const o = [];
  const X = (q) => 130 + (q - 1) * 70, Y = (v) => 400 - v * 14;
  const AR = [19, 18, 17, 16, 15, 14, 13, 12, 11, 10];
  const MR = [19, 17, 15, 13, 11, 9, 7, 5, 3, 1];
  [5, 10, 15].forEach((v) => { o.push(dash(100, Y(v), 820, Y(v), C.panelEdge, 1.5)); o.push(tx(92, Y(v) + 5, String(v), C.muted, 14, 'end', 400)); });
  o.push(tx(92, 405, '0', C.muted, 14, 'end', 400));
  o.push(axes(100, 400, 720, 290, 'Output Q (thousand meals a week)', 'Price, revenue (£ thousand)'));
  for (let q = 1; q <= 10; q++) o.push(tx(X(q), 424, String(q), C.muted, 14, 'middle', 400));
  o.push(poly(AR.map((v, i) => [X(i + 1), Y(v)]), C.blue));
  o.push(poly(MR.map((v, i) => [X(i + 1), Y(v)]), C.rust));
  AR.forEach((v, i) => o.push(dot(X(i + 1), Y(v), C.blue, 5)));
  MR.forEach((v, i) => o.push(dot(X(i + 1), Y(v), C.rust, 5)));
  o.push(tx(740, Y(10) - 14, 'AR = price', C.blue, 18));
  o.push(tx(776, Y(1) - 10, 'MR', C.rust, 18));
  o.push(dash(X(5), Y(15), X(5), Y(0), C.ink, 1.5));
  o.push(tx(X(5) + 10, Y(15) - 10, 'AR 15', C.blue, 15));
  o.push(tx(X(5) - 10, Y(11) + 26, 'MR 11', C.rust, 15, 'end'));
  return finish('Kestrel Kitchens: average and marginal revenue', 450, o, [
    'Average revenue is the price: P = 20 − Q.',
    'MR is below price: to sell one more unit the firm cuts the price on all units.',
    ['MR falls by 2 for each extra thousand meals; TR is highest, at 100, at Q = 10.', TEAL],
  ]);
}

// ---------- 3. Profit by output and each objective ----------
function profits() {
  const o = [];
  const P = [-11, 2, 12, 18, 20, 18, 11, -2, -20, -43];
  const Z = 230, k = 4, X = (q) => 110 + (q - 1) * 72;
  o.push(tx(100, 100, 'Profit (£ thousand a week)', C.ink, 17));
  [20, 0, -20, -40].forEach((v) => o.push(tx(98, Z - v * k + 5, String(v), C.muted, 14, 'end', 400)));
  P.forEach((v, i) => {
    const q = i + 1, x = X(q), h = Math.abs(v) * k;
    const good = v >= 15;
    const fill = v < 0 ? '#f3d9c8' : good ? C.teal : C.tealLight;
    const edge = v < 0 ? C.rust : C.tealDark;
    o.push(rect(x, v >= 0 ? Z - h : Z, 50, h, fill, edge, 2.5, 3));
    if (v >= 10) o.push(tx(x + 25, Z - 10, String(v), edge, 17, 'middle'));
    else o.push(tx(x + 25, v >= 0 ? Z - h - 8 : Z + h + 20, String(v), edge, 16, 'middle'));
    o.push(tx(x + 25, 450, String(q), C.ink, 16, 'middle'));
  });
  o.push(line(100, Z, 840, Z, C.ink, 3));
  o.push(dash(100, Z - 15 * k, 590, Z - 15 * k, C.tealDark, 2));
  o.push(tx(112, Z - 15 * k - 6, 'Target 15', C.tealDark, 14));
  o.push(tx(470, 478, 'Output Q (thousand meals a week)', C.ink, 17, 'middle'));
  const badge = (q, y, l) => `<circle cx="${X(q) + 25}" cy="${y}" r="13" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>` + tx(X(q) + 25, y + 6, l, C.ink, 16, 'middle');
  o.push(badge(5, 106, 'A'), badge(6, 118, 'B'), badge(7, 148, 'C'), badge(10, 205, 'D'));
  o.push(rect(200, 296, 330, 108, '#ffffff', C.panelEdge, 2.5, 12));
  [['A', 'Profit maximisation: Q = 5'], ['B', 'Revenue max, profit floor 15: Q = 6'], ['C', 'Sales volume max, profit ≥ 0: Q = 7'], ['D', 'Sales revenue max (MR = 0): Q = 10']]
    .forEach(([l, s], i) => { o.push(tx(214, 323 + i * 24, l, C.olive, 14)); o.push(tx(234, 323 + i * 24, s, C.ink, 14, 'start', 400)); });
  return finish('Kestrel Kitchens: profit at each output', 506, o, [
    'Profit peaks at Q = 5: from 4 to 5, MR (11) &gt; MC (9); from 5 to 6, MR (9) &lt; MC (11).',
    'Revenue maximisation at Q = 10 loses £43 thousand a week.',
    ['Profit satisficing with a target of 15: any of Q = 4, 5 or 6.', TEAL],
  ]);
}

// ---------- 4. Normal and supernormal profit ----------
function normal() {
  const o = [];
  const x0 = 190, k = 22;
  const rows = [[5, 20, 'split'], [6, 18, 'pass'], [7, 11, 'fail']];
  rows.forEach(([q, p, kind], i) => {
    const y = 150 + i * 84;
    o.push(tx(60, y + 36, `Q = ${q}`, C.ink, 22));
    if (kind === 'split') {
      o.push(rect(x0, y, 12 * k, 56, C.cream, C.olive, 3, 4));
      o.push(tx(x0 + 6 * k, y + 35, 'Normal 12', C.ink, 18, 'middle'));
      o.push(rect(x0 + 12 * k, y, 8 * k, 56, C.teal, C.tealDark, 3, 4));
      o.push(tx(x0 + 16 * k, y + 35, 'Supernormal 8', C.ink, 17, 'middle'));
      o.push(tx(x0 + 20 * k + 14, y + 35, 'accounting profit 20', C.muted, 15, 'start', 400));
    } else {
      o.push(rect(x0, y, p * k, 56, kind === 'pass' ? C.tealLight : '#f3d9c8', kind === 'pass' ? C.tealDark : C.rust, 3, 4));
      o.push(tx(x0 + 14, y + 35, `Accounting profit ${p}`, C.ink, 17));
      o.push(tx(Math.max(x0 + p * k + 14, x0 + 12 * k + 14), y + 35, kind === 'pass' ? 'meets at least normal profit' : 'below normal profit', kind === 'pass' ? C.tealDark : C.rust, 15, 'start', 700));
    }
  });
  o.push(dash(x0 + 12 * k, 128, x0 + 12 * k, 398, C.ink, 2.5));
  o.push(tx(x0 + 12 * k, 118, 'Normal profit: 12 (what the owner could earn elsewhere)', C.ink, 15, 'middle'));
  return finish('Accounting, normal and supernormal profit', 430, o, [
    'Normal profit is an opportunity cost: the owner could earn £12 thousand a week.',
    'At Q = 5, supernormal profit = 20 − 12 = 8.',
    ['At least normal profit required: Q = 7 (profit 11) fails, so the answer is 6.', TEAL],
  ], 'Kestrel Kitchens, £ thousand a week');
}

export const figures = [
  { name: '01-average-and-marginal-cost', after: '## Reading the cost side (3.2)', svg: costs(),
    alt: 'Line graph of Kestrel Kitchens average cost and marginal cost against output from 1 to 10 thousand meals a week. Marginal cost falls from 6 to 4 then rises to 24. Average cost falls from 30 to a lowest value of 11.00 between outputs 5 and 6, then rises to 14.30, with marginal cost cutting average cost at its minimum.',
    caption: 'Marginal cost cuts average cost at its minimum, between outputs 5 and 6.' },
  { name: '02-average-and-marginal-revenue', after: '## Reading the revenue side (3.3)', svg: revenue(),
    alt: 'Line graph of average revenue, which equals price and falls from 19 to 10, and marginal revenue, which falls by 2 each step from 19 to 1, against output from 1 to 10 thousand meals a week. At output 5, average revenue is 15 and marginal revenue is 11.',
    caption: 'Marginal revenue lies below average revenue because the price falls on all units.' },
  { name: '03-profit-and-objectives', after: '## Choosing output under each objective (3.1)', svg: profits(),
    alt: 'Bar chart of Kestrel Kitchens profit at outputs 1 to 10: minus 11, 2, 12, 18, 20, 18, 11, minus 2, minus 20, minus 43 in thousands of pounds. Profit maximisation is at output 5, revenue maximisation with a profit floor of 15 at output 6, sales volume maximisation at output 7 and unconstrained revenue maximisation at output 10, which makes a loss of 43. A dashed line marks a profit target of 15.',
    caption: 'Each objective picks a different output from the same profit table.' },
  { name: '04-normal-and-supernormal-profit', after: '## Accounting, normal and supernormal profit', svg: normal(),
    alt: 'Bars of accounting profit at outputs 5, 6 and 7 compared with normal profit of 12. At output 5, profit of 20 is 12 normal profit plus 8 supernormal profit. Output 6 has profit of 18, above normal profit. Output 7 has profit of 11, below normal profit.',
    caption: 'Supernormal profit is accounting profit above normal profit.' },
];
