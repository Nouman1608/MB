// Figures for AQA A-level Mathematics 7357 OT3, Mathematical modelling.
// Numbers are the lesson's own: T = 20 + 70e^(-kt), k = (1/5)ln(7/4); s = 4.9t^2 and 20 = 1/2 a (2.3)^2 with a = 7.56; X ~ B(20, 0.85), P(X >= 18) = 0.405.
import { C, svg, panel, t, arrow } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'aqa-a-level-mathematics-7357-ot3-mathematical-modelling';
const W = 900;
const fin = (h, n) => Math.ceil(h + n.height + 40);
const box = (x, y, w, h, lines, fill = C.tealLight, o = {}) =>
  rect(x, y, w, h, fill, C.panelEdge, 2.5, 12) +
  lines.map((s, i) => t(x + w / 2, y + h / 2 + 6 - ((lines.length - 1) * 13) + i * 26, s, { size: o.size || 19, weight: i === 0 ? 700 : 400, anchor: 'middle', fill: i === 0 ? C.ink : C.muted })).join('');
const curve = (f, a, b, X, Y, col, step = 0.05, w = 4) => {
  let d = '';
  for (let x = a; x <= b + 1e-9; x += step) d += (d ? 'L' : 'M') + X(x).toFixed(1) + ',' + Y(f(x)).toFixed(1);
  return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round"/>`;
};
const tick = (x, y, s, o = {}) => t(x, y, s, { size: 14, fill: C.muted, anchor: 'middle', ...o });

function cycle() {
  const o = [];
  const items = [
    ['1  Formulate', 'OT3.1, OT3.5', 'choose variables, state', 'assumptions, write equations'],
    ['2  Solve and use', 'OT3.2', 'find parameters from data;', 'use sensible inputs'],
    ['3  Interpret', 'OT3.3', 'turn outputs into statements', 'about the situation, with units'],
    ['4  Evaluate and refine', 'OT3.4', 'compare with reality; change the', 'weakest assumption and repeat'],
  ];
  const pos = [[60, 120], [490, 120], [490, 320], [60, 320]];
  items.forEach((it, i) => {
    const [x, y] = pos[i];
    o.push(rect(x, y, 350, 140, i === 3 ? C.cream : C.tealLight, C.panelEdge, 2.5, 14));
    o.push(t(x + 175, y + 38, it[0], { size: 22, weight: 700, anchor: 'middle' }));
    o.push(t(x + 175, y + 64, it[1], { size: 15, weight: 700, anchor: 'middle', fill: C.tealDark }));
    o.push(t(x + 175, y + 96, it[2], { size: 16, anchor: 'middle', fill: C.muted }));
    o.push(t(x + 175, y + 120, it[3], { size: 16, anchor: 'middle', fill: C.muted }));
  });
  o.push(arrow(414, 190, 486, 190, { color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(665, 264, 665, 316, { color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(486, 390, 414, 390, { color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(235, 316, 235, 264, { color: C.rust, marker: 'ahR', dash: '10 7' }));
  o.push(t(225, 296, 'repeat', { size: 15, weight: 700, fill: C.rust, anchor: 'end' }));
  const n = note(60, 500, 780, [
    'Name the assumption most responsible for any mismatch, change it and repeat.',
    'Interpret outputs with units and context, for example “the tea reaches 45 °C after about 9 minutes”.',
    ['OT3.2 and OT3.3 apply to a model you are given and to one you construct or select.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, fin(500, n), 'The modelling cycle', o.join('\n'));
}

function cooling() {
  const o = [];
  const x0 = 110, y0 = 410, u = 33, v = 3.5;
  const X = (x) => x0 + x * u, Y = (y) => y0 - y * v;
  const k = Math.log(7 / 4) / 5;
  const T = (x) => 20 + 70 * Math.exp(-k * x);
  o.push(arrow(X(-0.5), Y(0), X(23), Y(0), { w: 3 }));
  o.push(arrow(X(0), Y(-2), X(0), Y(100), { w: 3 }));
  o.push(t(X(23), Y(0) - 14, 't (minutes)', { size: 17, weight: 700, anchor: 'end' }));
  o.push(t(X(0) + 12, Y(100) + 4, 'T (°C)', { size: 17, weight: 700 }));
  [5, 10, 15, 20].forEach((i) => o.push(tick(X(i), Y(0) + 22, String(i))));
  [20, 40, 60, 80].forEach((i) => o.push(tick(X(0) - 12, Y(i) + 5, String(i), { anchor: 'end' })));
  o.push(dash(X(0), Y(20), X(22), Y(20), C.olive, 2.5));
  o.push(t(X(22), Y(20) + 22, 'room temperature, 20 °C', { size: 15, weight: 700, fill: C.olive, anchor: 'end' }));
  o.push(curve(T, 0, 22, X, Y, C.rust));
  o.push(dot(X(0), Y(90), C.mustard, 8), dot(X(5), Y(60), C.mustard, 8), dot(X(15), Y(T(15)), C.mustard, 8));
  o.push(`<circle cx="${X(15)}" cy="${Y(36)}" r="8" fill="#ffffff" stroke="${C.ink}" stroke-width="2.5"/>`);
  o.push(t(X(0) + 16, Y(90) - 6, '(0, 90)', { size: 16, weight: 700 }));
  o.push(t(X(5) + 14, Y(60) - 10, '(5, 60)', { size: 16, weight: 700 }));
  o.push(t(X(15) - 16, Y(T(15)) + 30, 'model: 33.1 °C', { size: 16, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(X(15) + 16, Y(36) - 14, 'thermometer: 36 °C', { size: 16, weight: 700 }));
  o.push(rect(530, 120, 330, 100, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(548, 154, 'T = 20 + 70e^(−kt)', { size: 21, weight: 700, fill: C.rust }));
  o.push(t(548, 184, 'k = (1/5) ln(7/4) = 0.112', { size: 16 }));
  o.push(t(548, 208, 'cools to 45 °C in about 9.2 minutes', { size: 15, fill: C.muted }));
  const n = note(60, 460, 780, [
    'Each minute the excess above room temperature is multiplied by 0.894, about 11% less.',
    'A reading of 36 °C at t = 15 shows a single constant k does not fit both readings.',
    ['Refine: the 20 may be higher near the cup, or k may depend on the container.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, fin(460, n), 'Model 1: a cooling drink', o.join('\n'));
}

function ball() {
  const o = [];
  const x0 = 120, y0 = 410, u = 270, v = 16;
  const X = (x) => x0 + x * u, Y = (y) => y0 - y * v;
  o.push(arrow(X(-0.05), Y(0), X(2.75), Y(0), { w: 3 }));
  o.push(arrow(X(0), Y(-1), X(0), Y(23.5), { w: 3 }));
  o.push(t(X(2.75), Y(0) - 14, 't (s)', { size: 17, weight: 700, anchor: 'end' }));
  o.push(t(X(0) + 12, Y(23.5) + 4, 's (m)', { size: 17, weight: 700 }));
  [0.5, 1, 1.5, 2, 2.5].forEach((i) => o.push(tick(X(i), Y(0) + 22, String(i))));
  [5, 10, 15, 20].forEach((i) => o.push(tick(X(0) - 12, Y(i) + 5, String(i), { anchor: 'end' })));
  o.push(dash(X(0), Y(20), X(2.6), Y(20), C.ink, 2));
  o.push(t(X(0.05), Y(20) - 10, 'window: 20 m above the ground', { size: 15, weight: 700 }));
  o.push(curve((x) => 4.9 * x * x, 0, 2.02, X, Y, C.rust, 0.02));
  o.push(curve((x) => 0.5 * 7.56 * x * x, 0, 2.3, X, Y, C.tealDark, 0.02));
  o.push(dot(X(2.02), Y(20), C.mustard, 9), dot(X(2.3), Y(20), C.mustard, 9));
  o.push(t(X(2.02) - 16, Y(20) - 14, 'model: t = 2.02 s', { size: 16, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(X(2.3) + 12, Y(20) + 40, 'stopwatch: 2.3 s', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(X(0.3), Y(11.5), 's = 4.9t²', { size: 19, weight: 700, fill: C.rust }));
  o.push(t(X(0.3), Y(11.5) + 22, 'no air resistance', { size: 14, fill: C.muted }));
  o.push(t(X(1.55), Y(6.6), 'fitted: a = 7.56 m s⁻²', { size: 16, weight: 700, fill: C.tealDark }));
  const n = note(60, 460, 780, [
    'Assumptions: particle, negligible air resistance, g = 9.8 m s⁻² constant over 20 m.',
    'The model gives a shorter time than observed: air resistance is the most likely cause.',
    ['Fitting a constant a to the data is a crude refinement, as air resistance grows with speed.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, fin(460, n), 'Model 2: a dropped ball', o.join('\n'));
}

function seeds() {
  const o = [];
  o.push(box(250, 100, 400, 70, ['Formulate', 'X ~ B(20, 0.85): X seeds germinate out of 20'], C.cream, { size: 17 }));
  o.push(arrow(450, 174, 450, 208, { color: C.tealDark, marker: 'ahT' }));
  const a = ['a fixed number of trials', '(20 seeds)', 'each seed germinates', 'or does not', 'same probability, 0.85,', 'for every seed', 'seeds germinate', 'independently'];
  for (let i = 0; i < 4; i++) {
    const x = 30 + i * 213;
    o.push(rect(x, 212, 200, 92, i === 3 ? '#efdfd2' : C.tealLight, i === 3 ? C.rust : C.panelEdge, 2.5, 12));
    o.push(t(x + 100, 248, a[i * 2], { size: 15, weight: 700, anchor: 'middle' }));
    o.push(t(x + 100, 272, a[i * 2 + 1], { size: 15, weight: 700, anchor: 'middle' }));
  }
  o.push(t(450, 330, 'the four assumptions of the binomial model', { size: 14, fill: C.muted, anchor: 'middle' }));
  o.push(arrow(450, 342, 450, 372, { color: C.tealDark, marker: 'ahT' }));
  o.push(box(40, 372, 390, 96, ['Use and interpret', 'P(X ≥ 18) = 0.405:', 'roughly a 40% chance'], C.tealLight, { size: 16 }));
  o.push(box(470, 372, 390, 96, ['Evaluate', 'seeds in one tray share soil, water', 'and temperature: independence is doubtful'], '#efdfd2', { size: 16 }));
  const n = note(60, 500, 780, [
    'The gardener should not rely on getting 18 seedlings from 20 seeds.',
    'If conditions are poor, many seeds fail together, so real variation is larger than the model suggests.',
    ['Sowing seeds in several trays in different places makes independence more reasonable.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, fin(500, n), 'Model 3: germinating seeds', o.join('\n'));
}

export const figures = [
  { name: '01-modelling-cycle', after: '## The modelling cycle', svg: cycle(), alt: 'Four-stage modelling cycle: formulate, solve and use, interpret, evaluate and refine, with an arrow returning to the start.', caption: 'The modelling cycle: formulate, solve and use, interpret, then evaluate and refine, repeating if needed.' },
  { name: '02-cooling-drink', after: '## Model 1: a cooling drink (exponential)', svg: cooling(), alt: 'Graph of T = 20 + 70e^(−kt) falling from 90 degrees towards 20 degrees, with the model value 33.1 and the observed 36 degrees at 15 minutes.', caption: 'The cooling model approaches room temperature but never falls below it; a reading of 36 °C at 15 minutes shows one constant k does not fit both readings.' },
  { name: '03-dropped-ball', after: '## Model 2: a dropped ball (kinematics)', svg: ball(), alt: 'Distance fallen against time for a dropped ball, with the no-air-resistance model reaching 20 metres at 2.02 seconds and a fitted model reaching it at 2.3 seconds.', caption: 'The model predicts 2.02 s for a 20 m drop, shorter than the observed 2.3 s; fitting a = 7.56 m s⁻² is a crude refinement.' },
  { name: '04-binomial-assumptions', after: '## Model 3: germinating seeds (binomial)', svg: seeds(), alt: 'Flow from the binomial model X ~ B(20, 0.85), through its four assumptions, to P(X ≥ 18) = 0.405 and an evaluation of independence.', caption: 'The binomial model rests on four assumptions; independence is the doubtful one when seeds share a tray.' },
];
