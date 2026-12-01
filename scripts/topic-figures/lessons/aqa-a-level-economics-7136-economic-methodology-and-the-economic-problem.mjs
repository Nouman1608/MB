// Figures for AQA A Level Economics 7136, Economic methodology and the economic problem.
// Uses only the lesson's invented Country N production possibilities (A to F) and its positive/normative table.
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

export const slug = 'aqa-a-level-economics-7136-economic-methodology-and-the-economic-problem';

// ---------- 1. Country N boundary and opportunity cost ----------
function boundary() {
  const o = [];
  const X = (f) => 110 + f * 9.6, Y = (m) => 450 - m * 6;
  o.push(axes(110, 450, 540, 340, 'Food (million tonnes)', 'Machines (thousand)'));
  [0, 10, 20, 30, 40, 50].forEach((f) => o.push(tx(X(f), 472, String(f), C.muted, 14, 'middle', 400)));
  [10, 20, 30, 40, 50].forEach((m) => o.push(tx(100, Y(m) + 5, String(m), C.muted, 14, 'end', 400)));
  const pts = [[0, 50, 'A'], [10, 48, 'B'], [20, 44, 'C'], [30, 37, 'D'], [40, 27, 'E'], [50, 0, 'F']];
  o.push(poly(pts.map(([f, m]) => [X(f), Y(m)]), C.blue, 4));
  // unemployed resources point inside the boundary
  o.push(dash(X(20), Y(30), X(20), Y(44), C.rust, 2.5));
  o.push(arrow(X(20), Y(31) - 4, X(20), Y(43) + 8, { color: C.rust, marker: 'ahR', w: 2.5 }));
  o.push(dot(X(20), Y(30), '#ffffff', 8));
  o.push(tx(X(20), Y(30) + 30, 'Inside: unemployed resources', C.rust, 15, 'middle'));
  o.push(tx(X(20) - 14, Y(37) + 4, '+14 thousand machines,', C.rust, 15, 'end'));
  o.push(tx(X(20) - 14, Y(37) + 22, 'no food lost', C.rust, 15, 'end'));
  pts.forEach(([f, m, l]) => o.push(dot(X(f), Y(m), C.mustard, 8)));
  const off = { A: [10, -14], B: [8, -14], C: [10, -14], D: [12, -12], E: [12, -10], F: [-6, -16] };
  pts.forEach(([f, m, l]) => o.push(tx(X(f) + off[l][0], Y(m) + off[l][1], l, C.ink, 18)));
  // opportunity-cost list
  o.push(panel(675, 150, 195, 275));
  o.push(tx(691, 180, 'Opportunity cost', C.ink, 16));
  o.push(tx(691, 200, 'of food (thousand', C.muted, 14, 'start', 400));
  o.push(tx(691, 218, 'machines per million t)', C.muted, 14, 'start', 400));
  [['A to B', '0.2'], ['B to C', '0.4'], ['C to D', '0.7'], ['D to E', '1.0'], ['E to F', '2.7']].forEach(([a, b], i) => {
    o.push(tx(691, 252 + i * 31, a, C.ink, 16, 'start', 400));
    o.push(tx(850, 252 + i * 31, b, C.tealDark, 17, 'end'));
  });
  o.push(tx(691, 406, 'It rises with more food', C.rust, 14, 'start', 700));
  return finish('Country N: opportunity cost on the boundary', 520, o, [
    'Opportunity cost = machines given up for each extra million tonnes of food.',
    'It rises from 0.2 to 2.7, so the boundary is concave to the origin.',
    ['Moving from inside the boundary to C costs no food: idle resources have no opportunity cost.', TEAL],
  ]);
}

// ---------- 2. What to draw for each event ----------
function mini(o, ox, oy, title, variant) {
  const w = 190, h = 125;
  o.push(panel(ox, oy, 400, 235, '#ffffff', C.panelEdge));
  o.push(tx(ox + 200, oy + 26, title, C.ink, 16, 'middle'));
  const x0 = ox + 50, y0 = oy + 205;
  o.push(line(x0, y0, x0 + 300, y0, C.ink, 2.5));
  o.push(line(x0, y0, x0, y0 - 150, C.ink, 2.5));
  o.push(tx(x0 + 300, y0 + 18, 'Food', C.muted, 13, 'end', 700));
  o.push(tx(x0 - 6, y0 - 156, 'Machines', C.muted, 13, 'start', 700));
  const curve = (s, hh, col, wd = 3.5) => path(`M${x0},${y0 - hh * s} C${x0 + w * s * 0.65},${y0 - hh * s} ${x0 + w * s},${y0 - hh * s * 0.65} ${x0 + w * s},${y0}`, { stroke: col, w: wd });
  if (variant === 'along') {
    o.push(curve(1, h, C.blue));
    o.push(dot(x0 + 60, y0 - 120, C.mustard, 7));
    o.push(dot(x0 + 150, y0 - 86, C.mustard, 7));
    o.push(arrow(x0 + 66, y0 - 119, x0 + 142, y0 - 88, { color: C.rust, marker: 'ahR', w: 2.5 }));
    o.push(tx(x0 + 210, y0 - 100, 'More food,', C.rust, 14));
    o.push(tx(x0 + 210, y0 - 82, 'fewer machines', C.rust, 14));
  } else if (variant === 'inside') {
    o.push(curve(1, h, C.blue));
    o.push(dot(x0 + 70, y0 - 60, '#ffffff', 7));
    o.push(arrow(x0 + 82, y0 - 70, x0 + 128, y0 - 103, { color: C.ink, w: 2, dash: '5 4' }));
    o.push(tx(x0 + 10, y0 - 30, 'Recession: point inside,', C.rust, 14));
    o.push(tx(x0 + 10, y0 - 12, 'boundary unchanged', C.rust, 14));
  } else if (variant === 'pivot') {
    o.push(curve(1, h, C.blue, 3));
    o.push(path(`M${x0},${y0 - 150} C${x0 + w * 0.65},${y0 - 150} ${x0 + w},${y0 - 100} ${x0 + w},${y0}`, { stroke: C.tealDark, w: 3.5 }));
    o.push(arrow(x0 - 18, y0 - h + 6, x0 - 18, y0 - 146, { color: C.rust, marker: 'ahR', w: 2.5 }));
    o.push(tx(x0 + 205, y0 - 100, 'Food intercept', C.rust, 14));
    o.push(tx(x0 + 205, y0 - 82, 'stays put', C.rust, 14));
  } else {
    o.push(curve(1, h, C.blue, 3));
    o.push(curve(1.3, h * 0.92, C.tealDark, 3.5));
    o.push(arrow(x0 + 120, y0 - 100, x0 + 160, y0 - 128, { color: C.rust, marker: 'ahR', w: 2.5 }));
    o.push(tx(x0 + 10, y0 - 30, 'Whole boundary', C.rust, 14));
    o.push(tx(x0 + 10, y0 - 12, 'moves outward', C.rust, 14));
  }
}
function events() {
  const o = [];
  mini(o, 40, 110, 'Choosing more of one good', 'along');
  mini(o, 460, 110, 'A recession', 'inside');
  mini(o, 40, 365, 'Better technology in machine making only', 'pivot');
  mini(o, 460, 365, 'Net investment or a larger labour force', 'out');
  return finish('Which boundary diagram answers the question', 625, o, [
    'Match the movement to the event; label axes, units, and the original and new boundary.',
    'Along the boundary: label the forgone quantity. Inside: no shift. Outward: growth.',
    ['A natural disaster destroying capital shifts the whole boundary inward.', TEAL],
  ]);
}

// ---------- 3. Positive or normative test ----------
function posNorm() {
  const o = [];
  o.push(rect(250, 115, 400, 70, C.cream, C.ink, 2.5, 14));
  o.push(tx(450, 146, 'Could evidence, in principle,', C.ink, 18, 'middle'));
  o.push(tx(450, 170, 'settle this claim?', C.ink, 18, 'middle'));
  o.push(arrow(380, 188, 230, 252, { color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(520, 188, 670, 252, { color: C.rust, marker: 'ahR' }));
  o.push(tx(262, 226, 'Yes', C.tealDark, 18, 'end'));
  o.push(tx(652, 214, 'No: it depends', C.rust, 16));
  o.push(tx(652, 234, 'on what is good', C.rust, 16));
  o.push(rect(50, 256, 360, 60, C.tealLight, C.tealDark, 2.5, 14));
  o.push(tx(230, 292, 'Positive (even if false)', C.tealDark, 20, 'middle'));
  o.push(rect(490, 256, 360, 60, '#f3d9c8', C.rust, 2.5, 14));
  o.push(tx(670, 292, 'Normative', C.rust, 20, 'middle'));
  o.push(panel(50, 330, 360, 130));
  o.push(tx(66, 358, 'Example from the lesson', C.muted, 14, 'start', 700));
  o.push(tx(66, 386, 'A higher minimum wage in Country P', C.ink, 15, 'start', 400));
  o.push(tx(66, 408, 'reduced employment of 16 to 17', C.ink, 15, 'start', 400));
  o.push(tx(66, 430, 'year olds.', C.ink, 15, 'start', 400));
  o.push(panel(490, 330, 360, 130));
  o.push(tx(506, 358, 'Example from the lesson', C.muted, 14, 'start', 700));
  o.push(tx(506, 386, 'The minimum wage in Country P is', C.ink, 15, 'start', 400));
  o.push(tx(506, 408, 'too low to live on.', C.ink, 15, 'start', 400));
  o.push(tx(506, 436, '"Too low" is a judgement.', C.rust, 15, 'start', 700));
  return finish('Positive or normative: one test', 480, o, [
    'A positive statement can be wrong; a statement about what people believe is positive.',
    'A conditional ("if the aim is X, then Y works better") can be positive.',
    ['Two people can accept the same evidence and still disagree about values.', TEAL],
  ]);
}

export const figures = [
  { name: '01-opportunity-cost-boundary', after: '## Opportunity cost from data', svg: boundary(),
    alt: 'Production possibility boundary for Country N with food in million tonnes on the horizontal axis and machines in thousand on the vertical axis. Points A to F run from 0 food and 50 machines to 50 food and 0 machines, bowed outward. Opportunity cost of food rises from 0.2 to 2.7 thousand machines per million tonnes. A point inside the boundary at 20 food and 30 machines shows unemployed resources, 14 thousand machines below point C.',
    caption: 'Country N: the opportunity cost of food rises along a concave boundary.' },
  { name: '02-which-diagram', after: '## Production possibility diagrams that answer the question', svg: events(),
    alt: 'Four small production possibility diagrams. A movement along the boundary means more of one good and fewer of the other. A recession is a point inside an unchanged boundary. Better technology in machine making only pivots the boundary outward along the machine axis with the food intercept unchanged. Net investment or a larger labour force shifts the whole boundary outward.',
    caption: 'Choose the movement that matches the event in the question.' },
  { name: '03-positive-or-normative', after: '## Positive and normative: the hard cases', svg: posNorm(),
    alt: 'Flow chart. The test is whether evidence could in principle settle a claim. If yes, the claim is positive, even if false; the example is that a higher minimum wage in Country P reduced employment of 16 to 17 year olds. If it depends on what is good, it is normative; the example is that the minimum wage in Country P is too low to live on.',
    caption: 'One test separates positive from normative statements.' },
];
