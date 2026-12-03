// Figures for OxfordAQA IGCSE Biology 9201, Homeostasis. Numbers are the lesson's own (invented data in the lesson).
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-biology-9201-homeostasis';
const W = 900;
const wrap = (s, n) => { const out = []; let ln = ''; s.split(' ').forEach((w) => { if ((ln + ' ' + w).trim().length > n) { out.push(ln.trim()); ln = w; } else ln += ' ' + w; }); out.push(ln.trim()); return out; };
const lines = (x, y, arr, o = {}, lh = 20) => arr.map((s, i) => t(x, y + i * lh, s, o)).join('');
const cblock = (x, cy, s, n, o, lh) => { const a = wrap(s, n); return lines(x, cy + 5 - ((a.length - 1) * lh) / 2, a, { anchor: 'middle', ...o }, lh); };
const box = (x, y, w, h, fill, edge, s, n, o = {}, lh = 21) => rect(x, y, w, h, fill, edge, 3, 14) + cblock(x + w / 2, y + h / 2, s, n, { size: 16, ...o }, lh);
const fin = (o, y, nl, title) => { const n = note(40, y, 820, nl); o.push(n.svg); return svg(W, y + n.height + 40, title, o.join('\n')); };

// ---------- 1. The control chain ----------
function chain() {
  const o = [];
  const names = ['Stimulus', 'Receptor', 'Coordination centre', 'Effector', 'Response'];
  const gen = ['a change', 'detects the stimulus', 'brain, spinal cord, pancreas', 'muscles and glands', 'brought about by the effector'];
  const ex = ['rise in the temperature of the blood', 'cells in the brain sensitive to blood temperature (and skin receptors)', 'the brain', 'sweat glands', 'sweat is released'];
  const fills = [C.cream, C.tealLight, '#dbe6f3', '#f3d9c8', C.sand];
  const edges = [C.olive, C.tealDark, C.blue, C.rust, C.olive];
  o.push(t(40, 118, 'The control chain', { size: 17, weight: 700, fill: C.muted }));
  names.forEach((n, i) => {
    const x = 40 + i * 168;
    o.push(rect(x, 130, 150, 100, fills[i], edges[i], 3, 14));
    o.push(cblock(x + 75, 158, n, 14, { size: 16, weight: 700, fill: edges[i] }, 20));
    o.push(cblock(x + 75, 202, gen[i], 20, { size: 13 }, 17));
    if (i < 4) o.push(arrow(x + 152, 180, x + 166, 180, { w: 2.5 }));
  });
  o.push(t(40, 290, 'Worked example: a runner on a hot day', { size: 17, weight: 700, fill: C.muted }));
  ex.forEach((s, i) => {
    const x = 40 + i * 168;
    o.push(rect(x, 302, 150, 112, '#ffffff', edges[i], 3, 14));
    o.push(cblock(x + 75, 358, s, 19, { size: 14 }, 19));
    if (i < 4) o.push(arrow(x + 152, 358, x + 166, 358, { w: 2.5 }));
  });
  return fin(o, 438, [
    'stimulus → receptor → coordination centre → effector → response',
    'Receptors detect stimuli; effectors bring about responses. Do not swap them.',
    ['The chain works for any situation, including ones you have not met before.', { fill: C.tealDark }],
  ], 'The parts of a control system');
}

// ---------- 2. Receptors ----------
function receptors() {
  const o = [];
  o.push(t(240, 110, 'Organ', { size: 16, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(t(650, 110, 'Receptors are sensitive to', { size: 16, weight: 700, anchor: 'middle', fill: C.muted }));
  const rows = [
    ['Eyes', 'Light', C.cream, C.olive],
    ['Ears', 'Sound, and changes in position (balance)', C.cream, C.olive],
    ['Tongue and nose', 'Chemicals (taste and smell)', C.cream, C.olive],
    ['Skin', 'Touch, pressure, pain and changes in temperature', C.tealLight, C.tealDark],
    ['Brain', 'Blood temperature and the concentration of water in the blood', '#dbe6f3', C.blue],
    ['Pancreas', 'The concentration of glucose in the blood', '#f3d9c8', C.rust],
  ];
  rows.forEach(([a, b, fill, edge], i) => {
    const y = 122 + i * 62;
    o.push(box(40, y, 200, 50, fill, edge, a, 20, { weight: 700 }));
    o.push(arrow(244, y + 25, 278, y + 25, { w: 2.5 }));
    o.push(box(282, y, 578, 50, '#ffffff', edge, b, 66, { size: 16 }));
  });
  return fin(o, 508, [
    'Learn the organ and what it detects as a pair.',
    'Receptors in the brain monitor the blood; receptors in the skin detect surface temperature.',
    ['The pancreas has glucose receptors and is also a coordination centre.', { fill: C.tealDark }],
  ], 'Where receptors are found');
}

// ---------- 3. Readings ----------
function readings() {
  const o = [];
  const Y = (v) => 400 - (v - 36.5) * 110;
  const chart = (x0, xmax, xs, pts, title, ticks, col) => {
    const X = (m) => x0 + 20 + (m / xmax) * 330;
    o.push(axes(x0, 400, 380, 250, 'Time / min', 'Core temperature / °C'));
    [37, 37.5, 38, 38.5].forEach((v) => o.push(line(x0 - 6, Y(v), x0, Y(v), C.ink, 2) + t(x0 - 12, Y(v) + 5, v.toFixed(1), { size: 13, anchor: 'end', fill: C.muted })));
    ticks.forEach((m) => o.push(line(X(m), 400, X(m), 406, C.ink, 2) + t(X(m), 424, String(m), { size: 13, anchor: 'middle', fill: C.muted })));
    o.push(path(pts.map(([m, v], i) => `${i ? 'L' : 'M'}${X(m)},${Y(v)}`).join(' '), { stroke: col, w: 3.5 }));
    pts.forEach(([m, v]) => { o.push(dot(X(m), Y(v), C.mustard, 7)); o.push(t(X(m), v < 37.05 ? Y(v) + 27 : Y(v) - 13, v.toFixed(1), { size: 13, weight: 700, anchor: 'middle' })); });
    o.push(t(x0 + 190, 106, title, { size: 15, weight: 700, anchor: 'middle' }));
    return X;
  };
  const X1 = chart(70, 150, 0, [[0, 36.8], [30, 37.2], [60, 37.0], [90, 36.9], [120, 37.3], [150, 37.1]], 'At rest: readings stay close together', [0, 30, 60, 90, 120, 150], C.tealDark);
  o.push(dash(70, Y(37.05), 70 + 380, Y(37.05), C.rust));
  o.push(t(70 + 372, Y(37.05) + 22, 'mean 37.05', { size: 13, weight: 700, anchor: 'end', fill: C.rust }));
  chart(490, 40, 0, [[0, 37.0], [10, 37.6], [20, 38.1], [30, 38.3], [40, 38.3]], 'During exercise: a rise, then it levels off', [0, 10, 20, 30, 40], C.rust);
  o.push(t(450, 466, 'Both graphs: vertical axis starts at 36.5 °C', { size: 14, anchor: 'middle', fill: C.muted, italic: true }));
  return fin(o, 488, [
    'At rest: range 37.3 − 36.8 = 0.5 °C around a mean of 37.05 °C, so relatively constant.',
    'Exercise: total rise 38.3 − 37.0 = 1.3 °C, fastest at first, then level at 38.3 °C.',
    ['A control system limits changes but does not remove them: “relatively” constant.', { fill: C.tealDark }],
  ], 'Body temperature readings');
}

// ---------- 4. Controlled conditions ----------
function conditions() {
  const o = [];
  const cards = [
    ['Temperature', 'Enzymes work best at a certain temperature', 'see 3.4.4', C.rust, '#f3d9c8'],
    ['Water content of the body', 'Too little or too much water affects cells', 'see 3.4.3', C.blue, '#dbe6f3'],
    ['Ion content of the body', 'Ions are needed for many cell processes', 'see 3.4.3', C.tealDark, C.tealLight],
    ['Blood glucose level', 'Glucose supplies cells with a source of energy for respiration', 'see 3.4.5', C.olive, C.cream],
  ];
  cards.forEach(([h, s, ref, edge, fill], i) => {
    const x = 40 + (i % 2) * 420, y = 118 + Math.floor(i / 2) * 170;
    o.push(rect(x, y, 400, 150, fill, edge, 3.5, 14));
    o.push(t(x + 200, y + 38, h, { size: 20, weight: 700, anchor: 'middle', fill: edge }));
    o.push(lines(x + 200, y + 76, wrap(s, 38), { size: 16, anchor: 'middle' }, 22));
    o.push(t(x + 200, y + 132, ref, { size: 14, anchor: 'middle', fill: C.muted }));
  });
  return fin(o, 478, [
    'Four conditions are controlled by automatic systems in the body.',
    'Homeostasis keeps them relatively constant because enzymes and cells work best in a narrow range.',
    ['Do not list only temperature and glucose: there are four.', { fill: C.tealDark }],
  ], 'The four conditions that are controlled');
}

export const figures = [
  { name: '01-control-chain', after: '## The parts of a control system', svg: chain(),
    alt: 'Two rows of five linked boxes: stimulus, receptor, coordination centre, effector and response, with a runner on a hot day as the worked example.',
    caption: 'The control chain, with a runner on a hot day as the worked example.' },
  { name: '02-receptors', after: '## Where receptors are found', svg: receptors(),
    alt: 'Six organs each linked to what their receptors detect: eyes light, ears sound and balance, tongue and nose chemicals, skin touch pressure pain and temperature, brain blood temperature and water, pancreas blood glucose.',
    caption: 'Where receptors are found and what they detect.' },
  { name: '03-temperature-readings', after: '## Reading data on a control system', svg: readings(),
    alt: 'Two line graphs of core temperature: at rest it varies between 36.8 and 37.3 degrees Celsius around a mean of 37.05, and during exercise it rises from 37.0 to 38.3 then levels off.',
    caption: 'Core temperature at rest and during exercise (the lesson’s invented data).' },
  { name: '04-controlled-conditions', after: '## Conditions that are controlled', svg: conditions(),
    alt: 'Four cards for the controlled conditions: temperature, water content, ion content and blood glucose level, with a reason each matters.',
    caption: 'The four conditions kept relatively constant by homeostasis.' },
];
