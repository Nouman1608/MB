// Figures for OxfordAQA A-level Mathematics 9660, M2.1 Mathematical modelling.
// Numbers are the lesson's own: the seven-step modelling cycle; worked example 1 (lorry 16 m, bridge 40 m, 15 m/s: 2.67 s and 3.73 s);
// worked example 3 (30 kg sledge, 45 N, 27 m predicted, 18 m measured in 6 s, F = 15 N, mu = 0.0510);
// worked example 5 (s = 20t - 1.25t^2, car stops at t = 8, s = 80, s(10) = 75).
import { C, svg, t, arrow } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-a-level-mathematics-9660-m2-mathematical-modelling';
const W = 900;
const pl = (pts, col, w = 5, extra = '') => `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;

// ---------- 1. The modelling cycle ----------
function cycle() {
  const o = [];
  const steps = [
    ['1', 'Describe', ['the real problem:', 'what to predict?']],
    ['2', 'Assume', ['simplify, e.g. a box', 'is a particle']],
    ['3', 'Formulate', ['force diagram,', 'equations of motion']],
    ['4', 'Solve', ['the equations', '']],
    ['5', 'Interpret', ['in context, with', 'units and accuracy']],
    ['6', 'Validate', ['compare with data', 'or common sense']],
    ['7', 'Refine', ['change the assumption', 'most likely to blame']],
  ];
  const bw = 180, bh = 100, gap = 30, xs = [45, 255, 465, 675];
  const pos = [[xs[0], 130], [xs[1], 130], [xs[2], 130], [xs[3], 130], [xs[3], 300], [xs[2], 300], [xs[1], 300]];
  steps.forEach(([n, h, d], i) => {
    const [x, y] = pos[i];
    const key = ['2', '5', '6'].includes(n);
    o.push(rect(x, y, bw, bh, key ? C.cream : C.tealLight, key ? C.olive : C.tealDark, 3, 12));
    o.push(`<circle cx="${x + 26}" cy="${y + 28}" r="16" fill="${C.ink}"/>` + t(x + 26, y + 34, n, { size: 18, weight: 700, anchor: 'middle', fill: '#ffffff' }));
    o.push(t(x + 52, y + 35, h, { size: 20, weight: 700 }));
    o.push(t(x + 16, y + 66, d[0], { size: 14, fill: C.muted }));
    if (d[1]) o.push(t(x + 16, y + 86, d[1], { size: 14, fill: C.muted }));
  });
  for (let i = 0; i < 3; i++) o.push(arrow(pos[i][0] + bw + 4, 180, pos[i + 1][0] - 4, 180, { color: C.ink, w: 4 }));
  o.push(arrow(xs[3] + bw / 2, 230 + 4, xs[3] + bw / 2, 300 - 4, { color: C.ink, w: 4 }));
  o.push(arrow(xs[3] - 4, 350, xs[2] + bw + 4, 350, { color: C.ink, w: 4 }));
  o.push(arrow(xs[2] - 4, 350, xs[1] + bw + 4, 350, { color: C.ink, w: 4 }));
  o.push(arrow(xs[1] + bw / 2, 296, xs[1] + bw / 2, 234, { color: C.rust, marker: 'ahR', w: 4, dash: '10 7' }));
  o.push(t(xs[1] + bw / 2 + 12, 270, 'repeat', { size: 16, weight: 700, fill: C.rust }));
  const n = note(60, 450, 780, [
    'Most marks come from steps 2, 5 and 6 (shaded): words rather than algebra.',
    'Refine: remove or change the assumption most likely to be responsible, then repeat.',
    ['A good comment names the assumption, says which way it moves the prediction, and links to data.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 450 + n.height + 40, 'The modelling cycle', o.join('\n'));
}

// ---------- 2. Lorry on a bridge: size matters ----------
function lorry() {
  const o = [];
  const x0 = 220, sc = 8;
  const bridge = (y) => o.push(rect(x0, y, 40 * sc, 16, C.rock, C.rockDark, 2.5, 3));
  // row 1: particle
  o.push(t(60, 140, 'Particle model', { size: 20, weight: 700 }));
  bridge(190);
  o.push(dot(x0, 170, C.mustard, 9), dot(x0 + 40 * sc, 170, C.mustard, 9));
  o.push(arrow(x0 + 12, 170, x0 + 40 * sc - 12, 170, { color: C.tealDark, marker: 'ahT', w: 4.5 }));
  o.push(t(x0 + 20 * sc, 152, '40 m', { size: 18, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(x0 + 40 * sc + 24, 176, '40 ÷ 15 = 2.67 s', { size: 19, weight: 700, fill: C.tealDark }));
  o.push(t(60, 166, 'ignores its length', { size: 15, fill: C.muted }));
  // row 2: with length
  o.push(t(60, 330, 'Allowing for length', { size: 20, weight: 700 }));
  bridge(410);
  const L = 16 * sc;
  o.push(`<rect x="${x0 - L}" y="${370}" width="${L}" height="36" rx="6" fill="${C.cream}" stroke="${C.olive}" stroke-width="2.5" stroke-dasharray="6 5"/>`);
  o.push(`<rect x="${x0 + 40 * sc}" y="${370}" width="${L}" height="36" rx="6" fill="${C.cream}" stroke="${C.olive}" stroke-width="2.5"/>`);
  o.push(t(x0 - L / 2, 394, '16 m', { size: 16, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(x0 + 40 * sc + L / 2, 394, '16 m', { size: 16, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(arrow(x0 + 4, 350, x0 + 40 * sc + L - 4, 350, { color: C.rust, marker: 'ahR', w: 4.5 }));
  o.push(t(x0 + (40 * sc + L) / 2, 340, 'front travels 40 + 16 = 56 m', { size: 18, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(60, 356, 'start: front at the bridge', { size: 15, fill: C.muted }));
  o.push(t(x0 + 40 * sc + L + 18, 396, '56 ÷ 15 = 3.73 s', { size: 19, weight: 700, fill: C.rust }));
  const n = note(60, 480, 780, [
    'Lorry 16 m long at a constant 15 m s⁻¹ over a bridge 40 m long: time to cross completely.',
    'The particle model underestimates by over a second: the length is comparable with the bridge.',
    ['Over a 300 km journey the same 16 m makes no practical difference: a particle is then suitable.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 480 + n.height + 40, 'When size matters: the lorry on the bridge', o.join('\n'));
}

// ---------- 3. Validity of a model ----------
function validity() {
  const o = [];
  const x0 = 130, y0 = 400, sx = 60, sy = 3.3;
  const X = (s) => x0 + s * sx, Y = (m) => y0 - m * sy;
  o.push(axes(x0, y0, 700, 300, 'time t (s)', 'displacement s (m)'));
  const a = [], b = [];
  for (let s = 0; s <= 8.0001; s += 0.1) a.push([X(s), Y(20 * s - 1.25 * s * s)]);
  for (let s = 8; s <= 10.0001; s += 0.1) b.push([X(s), Y(20 * s - 1.25 * s * s)]);
  o.push(pl(a, C.tealDark));
  o.push(pl(b, C.rust, 5, 'stroke-dasharray="9 8"'));
  o.push(dash(X(8), y0, X(8), Y(80), C.muted), dash(x0, Y(80), X(8), Y(80), C.muted), dash(x0, Y(75), X(10), Y(75), C.muted));
  o.push(dot(X(8), Y(80), C.mustard, 9), dot(X(10), Y(75), C.rust, 8));
  o.push(t(x0 - 12, Y(80) + 5, '80', { size: 15, anchor: 'end', fill: C.muted }));
  o.push(t(x0 - 12, Y(75) + 22, '75', { size: 15, anchor: 'end', fill: C.muted }));
  [8, 10].forEach((s) => o.push(t(X(s), y0 + 22, String(s), { size: 15, anchor: 'middle', fill: C.muted })));
  o.push(t(X(8) - 12, Y(80) - 22, 'car stops at t = 8, s = 80 m', { size: 18, weight: 700, anchor: 'end', fill: C.tealDark }));
  o.push(t(X(8) + 16, Y(52), 'formula: s = 75 at t = 10,', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(X(8) + 16, Y(52) + 22, 'as if the car were reversing', { size: 15, fill: C.rust }));
  o.push(line(X(0), y0 + 50, X(8), y0 + 50, C.tealDark, 6));
  o.push(t(X(4), y0 + 78, 'model valid: 0 ≤ t ≤ 8', { size: 18, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  const n = note(60, 520, 780, [
    'Braking from 20 m s⁻¹ at 2.5 m s⁻²: s = 20t − 1.25t², and v = 20 − 2.5t = 0 when t = 8.',
    'The formula says the car moves backwards after t = 8, which a braking car does not do.',
    ['Stating the range of validity is part of interpreting a model: 0 ≤ t ≤ 8 only.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 520 + n.height + 40, 'The range of validity of a model', o.join('\n'));
}

// ---------- 4. Refining a model with data ----------
function sledge() {
  const o = [];
  const x0 = 130, y0 = 400, sx = 100, sy = 10;
  const X = (s) => x0 + s * sx, Y = (m) => y0 - m * sy;
  o.push(axes(x0, y0, 700, 300, 'time t (s)', 'distance (m)'));
  const p = [], q = [];
  for (let s = 0; s <= 6.0001; s += 0.1) { p.push([X(s), Y(0.75 * s * s)]); q.push([X(s), Y(0.5 * s * s)]); }
  o.push(pl(p, C.rust), pl(q, C.tealDark));
  o.push(dash(x0, Y(27), X(6), Y(27), C.muted), dash(x0, Y(18), X(6), Y(18), C.muted), dash(X(6), y0, X(6), Y(27), C.muted));
  o.push(dot(X(6), Y(27), C.rust, 9), dot(X(6), Y(18), C.mustard, 9));
  [27, 18].forEach((m) => o.push(t(x0 - 12, Y(m) + 5, String(m), { size: 15, anchor: 'end', fill: C.muted })));
  o.push(t(X(6), y0 + 22, '6', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(t(X(6) + 18, Y(27) + 2, 'smooth: 27 m', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(X(6) + 18, Y(27) + 22, 'a = 1.5 m s⁻²', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(X(6) + 18, Y(18) + 2, 'measured: 18 m', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(X(6) + 18, Y(18) + 22, 'so a = 1 m s⁻²', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(X(1.0), Y(24), 'refined model: friction F = 15 N', { size: 18, weight: 700 }));
  o.push(t(X(1.0), Y(24) + 26, 'μ = 15 ÷ 294 = 0.0510', { size: 18, weight: 700 }));
  const n = note(60, 480, 780, [
    '30 kg sledge, tension 45 N, from rest. Smooth snow: 45 = 30a, a = 1.5, s = ½(1.5)(36) = 27 m.',
    'Measured 18 m in 6 s gives a = 1; then 45 − F = 30, F = 15 N, R = 30 × 9.8 = 294 N.',
    ['Predict, compare with data, refine one assumption, re-predict: the modelling cycle.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 480 + n.height + 40, 'Refining a model using data', o.join('\n'));
}

export const figures = [
  { name: '01-modelling-cycle', after: '## 1. The modelling cycle', svg: cycle(),
    alt: 'The seven-step modelling cycle: describe the real problem, make assumptions, formulate the mathematics, solve, interpret in context, validate against data or common sense, and refine the model, then repeat. Steps 2, 5 and 6 carry most exam marks.',
    caption: 'The modelling cycle: most marks come from assumptions, interpretation and validation.' },
  { name: '02-lorry-bridge', after: '### Treating a large body as a point mass', svg: lorry(),
    alt: 'A lorry 16 metres long crossing a bridge 40 metres long at 15 metres per second. Modelled as a particle it takes 40 divided by 15, which is 2.67 seconds. Allowing for its length the front travels 56 metres, taking 3.73 seconds.',
    caption: 'Worked example 1: allowing for the lorry’s length, 56 m rather than 40 m, gives 3.73 s rather than 2.67 s.' },
  { name: '03-sledge-refinement', after: '## 4. Refining a model using data', svg: sledge(),
    alt: 'Distance-time graph for a sledge pulled with a 45 newton rope. The smooth-snow model predicts 27 metres in 6 seconds, but 18 metres is measured. A refined model with friction of 15 newtons gives a coefficient of friction of 0.0510.',
    caption: 'Worked example 3: the model predicts 27 m, the data say 18 m, so friction F = 15 N is added.' },
  { name: '04-model-validity', after: '## 6. The range of validity of a model', svg: validity(),
    alt: 'Displacement-time graph of s equals 20t minus 1.25 t squared for a braking car. The car stops at t equals 8 seconds after 80 metres. The formula then gives 75 metres at t equals 10, as if the car were reversing, so the model is valid only for t from 0 to 8.',
    caption: 'Worked example 5: the formula is valid for 0 ≤ t ≤ 8 only, because a braking car does not reverse.' },
];
