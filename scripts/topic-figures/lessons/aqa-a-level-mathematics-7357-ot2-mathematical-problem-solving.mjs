// Figures for AQA A-level Mathematics 7357 OT2, Mathematical problem solving. Numbers are the lesson's own worked examples 1, 3, 5 and 6.
import { C, svg, panel, t, arrow } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'aqa-a-level-mathematics-7357-ot2-mathematical-problem-solving';
const W = 900;
const fin = (h, n) => Math.ceil(h + n.height + 40);
const box = (x, y, w, h, lines, fill = C.tealLight, o = {}) =>
  rect(x, y, w, h, fill, C.panelEdge, 2.5, 12) +
  lines.map((s, i) => t(x + w / 2, y + h / 2 + 6 - ((lines.length - 1) * 13) + i * 26, s, { size: o.size || 19, weight: i === 0 ? 700 : 400, anchor: 'middle', fill: i === 0 ? C.ink : C.muted })).join('');

function cycle() {
  const o = [];
  o.push(t(450, 106, 'A pen against a wall: 60 m of fencing, three sides', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(box(130, 130, 300, 100, ['1  Specify', 'maximise area A; sides x and', '60 − 2x'], C.tealLight, { size: 17 }));
  o.push(box(500, 130, 300, 100, ['2  Collect', 'fencing 60 m; later: the wall', 'is only 20 m long'], C.tealLight, { size: 17 }));
  o.push(box(500, 300, 300, 100, ['3  Process and represent', 'A = 60x − 2x², x = 15:', '450 m²'], C.tealLight, { size: 17 }));
  o.push(box(130, 300, 300, 100, ['4  Interpret', 'first answer ignores the wall', 'so x ≥ 20 was missed'], C.cream, { size: 17 }));
  o.push(arrow(434, 180, 496, 180, { color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(650, 234, 650, 296, { color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(496, 350, 434, 350, { color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(280, 296, 280, 234, { color: C.rust, marker: 'ahR', dash: '10 7' }));
  o.push(t(268, 272, 'repeat if needed', { size: 15, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(box(250, 424, 400, 56, ['Second pass: x = 20, A = 400 m²'], C.mustard, { size: 19 }));
  const n = note(60, 515, 780, [
    'Interpreting the first answer against reality showed a constraint had been missed.',
    'On x ≥ 20, A = 60x − 2x² is decreasing, so its greatest value is at x = 20: a 20 m by 20 m pen.',
    ['The cycle: specify, collect information, process and represent, interpret; repeat if needed.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, fin(515, n), 'The problem-solving cycle in action', o.join('\n'));
}

function theatre() {
  const o = [];
  o.push(rect(30, 100, 400, 330, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(50, 138, 'What is changing, and by how much?', { size: 18, weight: 700, fill: C.tealDark }));
  [['Equal additions', 'arithmetic sequence'], ['Equal multiplications', 'geometric sequence'], ['Rate of change proportional', 'to amount: exponential'], ['Maximum or minimum', 'derivative or completing the square']].forEach(([a, b], i) => {
    o.push(t(50, 184 + i * 62, a, { size: 17, weight: 700 }));
    o.push(t(50, 184 + i * 62 + 24, '→ ' + b, { size: 16, fill: C.muted }));
  });
  const x0 = 540, y0 = 400, v = 0.2;
  const Y = (s) => y0 - s * v;
  o.push(t(680, 134, 'Theatre: 20 seats in row 1, 2 more each row', { size: 15, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(line(x0 - 20, y0, 860, y0, C.ink, 3));
  [[23, 966, C.teal, 560], [24, 1032, C.mustard, 700]].forEach(([n, s, col, x]) => {
    o.push(rect(x, Y(s), 100, s * v, col, C.ink, 2.5, 4));
    o.push(t(x + 50, Y(s) + 34, String(s), { size: 24, weight: 700, anchor: 'middle' }));
    o.push(t(x + 50, y0 + 28, 'S' + (n === 23 ? '₂₃' : '₂₄') + ' = ' + n + ' × ' + (n === 23 ? '42' : '43'), { size: 15, weight: 700, anchor: 'middle' }));
  });
  o.push(dash(x0 - 20, Y(1000), 860, Y(1000), C.rust, 2.5));
  o.push(t(x0 - 20, Y(1000) - 10, '1000 people', { size: 15, weight: 700, fill: C.rust }));
  const n = note(60, 475, 780, [
    'Sₙ = n(n + 19); n(n + 19) = 1000 gives 23.5 rows, but n must be a whole number.',
    'S₂₃ = 966 &lt; 1000 and S₂₄ = 1032 ≥ 1000, so 24 rows are needed, the last partly filled.',
    ['Writing “23.5 rows” loses the final mark.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, fin(475, n), 'Recognising structure: an arithmetic series', o.join('\n'));
}

function trapezium() {
  const o = [];
  const x0 = 110, y0 = 420, u = 380, v = 100;
  const X = (x) => x0 + x * u, Y = (y) => y0 - y * v;
  const pts = [[0, 1], [0.25, 1.0645], [0.5, 1.2840], [0.75, 1.7551], [1, 2.7183]];
  o.push(arrow(X(-0.08), Y(0), X(1.22), Y(0), { w: 3 }));
  o.push(arrow(X(0), Y(-0.1), X(0), Y(3.1), { w: 3 }));
  o.push(t(X(1.22), Y(0) + 34, 'x', { size: 19, weight: 700, anchor: 'end' }));
  o.push(t(X(0) + 12, Y(3.1) + 6, 'y', { size: 19, weight: 700 }));
  const poly = `${X(0)},${Y(0)} ` + pts.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ') + ` ${X(1)},${Y(0)}`;
  o.push(`<polygon points="${poly}" fill="#f2e7b8" stroke="${C.olive}" stroke-width="2.5"/>`);
  pts.forEach(([x, y]) => o.push(line(X(x), Y(0), X(x), Y(y), C.olive, 2)));
  let d = '';
  for (let x = 0; x <= 1.0001; x += 0.01) d += (d ? 'L' : 'M') + X(x).toFixed(1) + ',' + Y(Math.exp(x * x)).toFixed(1);
  o.push(`<path d="${d}" fill="none" stroke="${C.rust}" stroke-width="4"/>`);
  pts.forEach(([x, y]) => o.push(dot(X(x), Y(y), C.mustard, 6)));
  [0, 0.25, 0.5, 0.75, 1].forEach((x) => o.push(t(X(x), Y(0) + 24, String(x), { size: 14, fill: C.muted, anchor: 'middle' })));
  o.push(t(X(0.05), Y(2.5), 'y = e^(x²)', { size: 20, weight: 700, fill: C.rust }));
  o.push(rect(560, 130, 300, 230, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(580, 166, '4 strips, h = 0.25', { size: 17, weight: 700 }));
  o.push(t(580, 198, 'Area ≈ 1.491', { size: 22, weight: 700, fill: C.olive }));
  o.push(t(580, 238, 'e^(x²) curves upwards (convex),', { size: 15 }));
  o.push(t(580, 260, 'so each top edge lies above', { size: 15 }));
  o.push(t(580, 282, 'the curve: an overestimate.', { size: 15, weight: 700, fill: C.tealDark }));
  o.push(t(580, 318, 'True value about 1.463', { size: 15, fill: C.muted }));
  o.push(t(580, 340, '(error roughly 2%)', { size: 15, fill: C.muted }));
  const n = note(60, 475, 780, [
    'Say over- or underestimate by referring to the shape of the curve (convex or concave).',
    'More strips reduce the error.',
    ['Reasoned estimate: the integrand runs from 1 to 2.72, so the area lies between 1 and 2.72.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, fin(475, n), 'Evaluating a trapezium rule estimate', o.join('\n'));
}

function vt() {
  const o = [];
  const x0 = 110, y0 = 390, u = 22, v = 16;
  const X = (x) => x0 + x * u, Y = (y) => y0 - y * v;
  o.push(arrow(X(-1), Y(0), X(32), Y(0), { w: 3 }));
  o.push(arrow(X(0), Y(-1), X(0), Y(17.5), { w: 3 }));
  o.push(t(X(32), Y(0) + 40, 't (s)', { size: 17, weight: 700, anchor: 'end' }));
  o.push(t(X(0) + 12, Y(17.5) + 4, 'v (m s⁻¹)', { size: 17, weight: 700 }));
  o.push(`<polygon points="${X(0)},${Y(0)} ${X(6)},${Y(15)} ${X(6)},${Y(0)}" fill="#dce9e7"/>`);
  o.push(`<polygon points="${X(6)},${Y(0)} ${X(6)},${Y(15)} ${X(26)},${Y(15)} ${X(26)},${Y(0)}" fill="#f2e7b8"/>`);
  o.push(`<polygon points="${X(26)},${Y(0)} ${X(26)},${Y(15)} ${X(30)},${Y(0)}" fill="#efdfd2"/>`);
  o.push(`<polyline points="${X(0)},${Y(0)} ${X(6)},${Y(15)} ${X(26)},${Y(15)} ${X(30)},${Y(0)}" fill="none" stroke="${C.rust}" stroke-width="4.5" stroke-linejoin="round"/>`);
  [6, 26].forEach((x) => o.push(dash(X(x), Y(15), X(x), Y(0), C.ink, 1.8)));
  [[0, 0], [6, 15], [26, 15], [30, 0]].forEach(([a, b]) => o.push(dot(X(a), Y(b), C.mustard, 7)));
  [0, 6, 26, 30].forEach((x) => o.push(t(X(x), Y(0) + 28, String(x), { size: 14, fill: C.muted, anchor: 'middle' })));
  o.push(t(X(0) - 8, Y(15) + 5, '15', { size: 14, fill: C.muted, anchor: 'end' }));
  o.push(t(X(3.6), Y(4), '½ × 6 × 15', { size: 14, weight: 700, anchor: 'middle' }));
  o.push(t(X(3.6), Y(4) + 20, '= 45', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(X(16), Y(7), '20 × 15 = 300', { size: 19, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(X(29.5), Y(9), '½ × 4 × 15', { size: 14, weight: 700 }));
  o.push(t(X(29.5), Y(9) + 20, '= 30', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(X(1.6), Y(15) - 14, 'gradient 2.5 m s⁻²', { size: 14, weight: 700, fill: C.tealDark }));
  o.push(t(X(29.5), Y(15) + 6, 'gradient', { size: 14, weight: 700, fill: C.rust }));
  o.push(t(X(29.5), Y(15) + 26, '−3.75 m s⁻²', { size: 14, weight: 700, fill: C.rust }));
  o.push(t(X(16), Y(15) - 14, '15 m s⁻¹ for 20 s', { size: 14, weight: 700, anchor: 'middle' }));
  o.push(rect(250, 190, 230, 56, C.mustard, C.ink, 2.5, 12));
  o.push(t(365, 226, 'Total = 375 m', { size: 22, weight: 700, anchor: 'middle' }));
  const n = note(60, 450, 780, [
    'Distance is the area under the velocity–time graph: 45 + 300 + 30 = 375 m.',
    'Or use the trapezium area directly: ½ × (30 + 20) × 15 = 375 m.',
    ['Label the quantities used in the calculation when you construct a diagram.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, fin(450, n), 'A velocity–time diagram', o.join('\n'));
}

export const figures = [
  { name: '01-problem-solving-cycle', after: '## OT2.6 The cycle: specify, collect, process, interpret, repeat', svg: cycle(), alt: 'Four-stage problem-solving cycle applied to a pen against a wall, with a first answer of 450 square metres and a corrected answer of 400 square metres.', caption: 'Worked example 3 follows the cycle twice: the first pass gives 450 m², interpreting it shows the 20 m wall was missed, and the second pass gives 400 m².' },
  { name: '02-recognising-structure', after: '## OT2.1 Recognising structure', svg: theatre(), alt: 'Clues for recognising structure beside a bar chart showing S23 = 966 and S24 = 1032 against a target of 1000 people.', caption: 'Spotting an arithmetic series gives 23.5 rows, and the whole-number interpretation gives 24 rows because S₂₃ = 966 is below 1000.' },
  { name: '03-trapezium-overestimate', after: '## OT2.5 Evaluating accuracy and limitations', svg: trapezium(), alt: 'Graph of y = e to the power x squared from 0 to 1 with four trapezia whose top edges lie above the curve.', caption: 'The curve is convex, so the four trapezia lie above it and the estimate of 1.491 is an overestimate.' },
  { name: '04-velocity-time-diagram', after: '## OT2.7 Diagrams, including in mechanics', svg: vt(), alt: 'Velocity–time graph rising to 15 metres per second in 6 seconds, constant for 20 seconds, then falling to rest in 4 seconds, with areas 45, 300 and 30.', caption: 'The distance travelled is the area under the graph: 45 + 300 + 30 = 375 m.' },
];
