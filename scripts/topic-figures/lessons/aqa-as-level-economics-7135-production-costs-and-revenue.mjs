// Figures for AQA AS Economics 7135, 3.1.3 Production, costs and revenue (bakery cost and revenue table).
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
export const slug = 'aqa-as-level-economics-7135-production-costs-and-revenue';
const TEAL = { fill: C.tealDark };

// ---------- 1. Productivity ----------
function productivity() {
  const o = [];
  const base = 400, k = 4.2;
  o.push(`<line x1="60" y1="${base}" x2="840" y2="${base}" stroke="${C.ink}" stroke-width="3"/>`);
  [[150, 50, C.mustard, '50', '8 workers bake 400 loaves an hour'], [520, 60, C.tealDark, '60', 'New ovens: 8 workers bake 480 loaves an hour']].forEach(([x, v, fill, lab, cap]) => {
    o.push(rect(x, base - v * k, 190, v * k, fill, C.ink, 2.5, 0));
    o.push(tx(x + 95, base - v * k - 14, lab + ' loaves per worker', C.ink, 19, 'middle'));
    o.push(tx(x + 95, base + 30, cap, C.ink, 15, 'middle', 400));
  });
  o.push(arrow(352, 280, 508, 280, { color: C.rust, marker: 'ahR', w: 3.5 }));
  o.push(tx(430, 262, '+10 = 20%', C.rust, 20, 'middle'));
  return finish('A bakery: labour productivity', 450, o, [
    'Productivity rise = (60 − 50) ÷ 50 = 20%.',
    'With the same wage, more output per worker means a lower labour cost per unit.',
    ['Check output rose because productivity rose, not just because more workers were hired.', TEAL],
  ], 'Labour productivity = output per worker');
}

// ---------- 2. Average cost curves from the table ----------
const X = (q) => 70 + q * 115, Y = (c) => 440 - c * 1.6;
const AFC = [120, 60, 40, 30, 24, 20], AVC = [60, 50, 50, 55, 64, 76.67], ATC = [180, 110, 90, 85, 88, 96.67];
function costs() {
  const o = [];
  o.push(axes(70, 440, 760, 335, 'Output (hundreds of loaves a day)', 'Cost per hundred loaves (£)'));
  [1, 2, 3, 4, 5, 6].forEach((q) => o.push(tx(X(q), 462, String(q), C.muted, 14, 'middle', 400)));
  [[0, '0'], [50, '50'], [100, '100'], [150, '150']].forEach(([c, l]) => o.push(tx(62, Y(c) + 5, l, C.muted, 14, 'end', 400)));
  const curve = (arr, col, name, dy) => {
    o.push(poly(arr.map((v, i) => [X(i + 1), Y(v)]), col, 4));
    arr.forEach((v, i) => o.push(dot(X(i + 1), Y(v), col, 5)));
    o.push(tx(X(6) + 14, Y(arr[5]) + dy, name, col, 18));
  };
  curve(ATC, C.rust, 'ATC', 5); curve(AVC, C.blue, 'AVC', 5); curve(AFC, C.tealDark, 'AFC', 5);
  o.push(dash(X(4), Y(85), X(4), 440, C.ink, 1.5));
  o.push(tx(X(4) + 12, Y(85) - 18, 'ATC lowest: 85 at output 4', C.rust, 15));
  return finish('The bakery’s average costs', 500, o, [
    'AFC falls continuously because the same 120 is spread over more output.',
    'ATC is U-shaped: it falls to 85 at an output of 4, then rises.',
    ['At AS you describe this shape; you are not asked to prove it from diminishing returns.', TEAL],
  ], 'Fixed cost 120 a day');
}

// ---------- 3. Profit at each output ----------
function profit() {
  const o = [];
  const out = [0, 1, 2, 3, 4, 5, 6], tr = [0, 150, 280, 390, 480, 550, 600], tc = [120, 180, 220, 270, 340, 440, 580], pr = [-120, -30, 60, 120, 140, 110, 20];
  const z = 260, k = 0.9;
  o.push(`<line x1="60" y1="${z}" x2="850" y2="${z}" stroke="${C.ink}" stroke-width="3"/>`);
  out.forEach((q, i) => {
    const x = 95 + i * 108, v = pr[i], h = Math.abs(v) * k, top = v >= 0 ? z - h : z;
    const fill = i === 4 ? C.mustard : v < 0 ? C.rust : C.teal;
    o.push(rect(x, top, 80, h, fill, C.ink, 2.5, 0));
    o.push(tx(x + 40, v >= 0 ? top - 10 : top + h + 22, (v < 0 ? '−' : '') + Math.abs(v), C.ink, 18, 'middle'));
    o.push(tx(x + 40, 416, 'Output ' + q, C.ink, 16, 'middle'));
    o.push(tx(x + 40, 440, 'TR ' + tr[i], C.muted, 14, 'middle', 400));
    o.push(tx(x + 40, 460, 'TC ' + tc[i], C.muted, 14, 'middle', 400));
  });
  o.push(tx(60, 112, 'Profit = TR − TC (£ a day); output in hundreds of loaves', C.ink, 17));
  return finish('Profit at each output', 495, o, [
    'Profit is greatest at an output of 4: 480 − 340 = 140.',
    'Revenue is highest at an output of 6 (600), but profit is only 20.',
    ['Maximising revenue and maximising profit are different objectives; at AS compare profit at each output.', TEAL],
  ]);
}

// ---------- 4. LRAC ----------
function lrac() {
  const o = [];
  o.push(axes(90, 400, 740, 300, 'Output', 'Long-run average cost'));
  o.push(path('M150,130 C200,300 300,340 420,340 L520,340 C640,340 720,260 780,150', { stroke: C.blue, w: 4.5 }));
  o.push(tx(790, 150, 'LRAC', C.blue, 20));
  const br = (x1, x2, y, label, col) => {
    o.push(line(x1, y, x2, y, col, 3)); o.push(line(x1, y - 8, x1, y + 8, col, 3)); o.push(line(x2, y - 8, x2, y + 8, col, 3));
    label.forEach((l, i) => o.push(tx((x1 + x2) / 2, y + 28 + i * 20, l, col, 15, 'middle')));
  };
  br(150, 330, 480, ['Economies of scale', 'outweigh diseconomies:', 'LRAC falls'], C.tealDark);
  br(345, 560, 480, ['Flat across a', 'range of outputs'], C.olive);
  br(575, 780, 480, ['Diseconomies dominate:', 'LRAC rises'], C.rust);
  return finish('The long-run average cost curve', 560, o, [
    'Internal: technical, purchasing, managerial, financial, marketing and risk-bearing.',
    'External economies come from industry growth and lower costs for every firm.',
    ['Diseconomies: slower communication, harder coordination and less control of costs.', TEAL],
  ]);
}

export const figures = [
  { name: '01-labour-productivity', after: '## 3.1.3.1 Productivity', svg: productivity(),
    alt: 'Two bars for a bakery. Before: 8 workers bake 400 loaves an hour, 50 loaves per worker. After new ovens: 8 workers bake 480 loaves an hour, 60 loaves per worker. An arrow shows a rise of 10, which is a productivity rise of 20 percent.',
    caption: 'Labour productivity rises from 50 to 60 loaves per worker: a 20% rise.' },
  { name: '02-average-cost-curves', after: '### Worked example: one bakery\'s cost and revenue table', svg: costs(),
    alt: 'Line chart of the bakery average costs by output in hundreds of loaves. Average fixed cost falls from 120 to 20. Average variable cost is 60, 50, 50, 55, 64 and 76.67. Average total cost is U-shaped: 180, 110, 90, 85, 88 and 96.67, with its lowest point of 85 at an output of 4.',
    caption: 'AFC falls throughout while ATC is U-shaped with its minimum of 85 at an output of 4.' },
  { name: '03-profit-by-output', after: '### Worked example: one bakery\'s cost and revenue table', svg: profit(),
    alt: 'Bar chart of the bakery profit at each output from 0 to 6 hundred loaves: minus 120, minus 30, 60, 120, 140, 110 and 20 pounds a day, with total revenue and total cost shown under each bar. Profit is greatest at an output of 4, while revenue is highest at 6.',
    caption: 'Profit is greatest at an output of 4 (140), not where revenue is highest.' },
  { name: '04-lrac-curve', after: '## 3.1.3.4 Economies and diseconomies of scale', svg: lrac(),
    alt: 'A long-run average cost curve that falls where economies of scale outweigh diseconomies, is flat across a range of outputs, then rises where diseconomies of scale dominate.',
    caption: 'The LRAC curve falls, flattens and then rises as diseconomies take over.' },
];
