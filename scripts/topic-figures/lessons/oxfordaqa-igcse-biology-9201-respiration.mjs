// Figures for OxfordAQA IGCSE Biology 9201, Respiration. Numbers are the lesson's own (invented data in the lesson).
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-biology-9201-respiration';
const W = 900;
const wrap = (s, n) => { const out = []; let ln = ''; s.split(' ').forEach((w) => { if ((ln + ' ' + w).trim().length > n) { out.push(ln.trim()); ln = w; } else ln += ' ' + w; }); out.push(ln.trim()); return out; };
const lines = (x, y, arr, o = {}, lh = 20) => arr.map((s, i) => t(x, y + i * lh, s, o)).join('');
const cblock = (x, cy, s, n, o, lh) => { const a = wrap(s, n); return lines(x, cy + 5 - ((a.length - 1) * lh) / 2, a, { anchor: 'middle', ...o }, lh); };
const box = (x, y, w, h, fill, edge, s, n, o = {}, lh = 21) => rect(x, y, w, h, fill, edge, 3, 14) + cblock(x + w / 2, y + h / 2, s, n, { size: 16, ...o }, lh);
const fin = (o, y, nl, title) => { const n = note(40, y, 820, nl); o.push(n.svg); return svg(W, y + n.height + 40, title, o.join('\n')); };

// ---------- 1. Aerobic vs anaerobic ----------
function compare() {
  const o = [];
  const cols = [
    ['Aerobic', 190, C.tealLight, C.tealDark],
    ['Anaerobic (muscle)', 415, '#f3d9c8', C.rust],
    ['Anaerobic (plants, some microorganisms)', 640, C.cream, C.olive],
  ];
  cols.forEach(([h, x, fill, edge]) => o.push(box(x, 112, 215, 58, fill, edge, h, 22, { size: 16, weight: 700, fill: edge }, 19)));
  const rows = [
    ['Equation', ['glucose + oxygen → carbon dioxide + water', 'glucose → lactic acid', 'glucose → ethanol + carbon dioxide']],
    ['Oxygen needed?', ['Yes', 'No', 'No']],
    ['Glucose breakdown', ['Complete', 'Incomplete', 'Incomplete']],
    ['Energy transferred', ['Much more', 'Much less', 'Much less']],
  ];
  rows.forEach(([lab, cells], r) => {
    const y = 184 + r * 76, h = 66;
    o.push(t(40, y + h / 2 + 5, lab, { size: 15, weight: 700, fill: C.muted }));
    cells.forEach((s, i) => o.push(box(cols[i][1], y, 215, h, '#ffffff', cols[i][3], s, 22, { size: 15, weight: r > 0 ? 700 : 400 }, 19)));
  });
  return fin(o, 500, [
    'Anaerobic respiration transfers much less energy, not none.',
    'Muscle makes lactic acid; plants and yeast make ethanol and carbon dioxide.',
    ['Never give lactic acid as a product in plants or yeast.', { fill: C.tealDark }],
  ], 'Aerobic and anaerobic respiration compared');
}

// ---------- 2. Seeds warm up ----------
function seeds() {
  const o = [];
  const x0 = 120, y0 = 380, X = (d) => x0 + 40 + d * 190, Y = (v) => y0 - (v - 19) * 46;
  o.push(axes(x0, y0, 660, 280, '', 'Temperature / °C'));
  o.push(t(x0 + 660 - 4, y0 + 52, 'Day', { size: 18, weight: 700, anchor: 'end' }));
  [20, 22, 24].forEach((v) => o.push(line(x0 - 6, Y(v), x0, Y(v), C.ink, 2) + t(x0 - 12, Y(v) + 5, String(v), { size: 14, anchor: 'end', fill: C.muted })));
  [0, 1, 2, 3].forEach((d) => o.push(line(X(d), y0, X(d), y0 + 6, C.ink, 2) + t(X(d), y0 + 26, String(d), { size: 14, anchor: 'middle', fill: C.muted })));
  const A = [20.0, 21.5, 23.0, 24.5], B = [20.0, 20.0, 20.1, 20.0];
  o.push(path(A.map((v, i) => `${i ? 'L' : 'M'}${X(i)},${Y(v)}`).join(' '), { stroke: C.tealDark, w: 3.5 }));
  o.push(path(B.map((v, i) => `${i ? 'L' : 'M'}${X(i)},${Y(v)}`).join(' '), { stroke: C.rust, w: 3.5 }));
  A.forEach((v, i) => { if (i) { o.push(dot(X(i), Y(v), C.tealLight)); o.push(t(X(i), Y(v) - 14, v.toFixed(1), { size: 14, weight: 700, anchor: 'middle' })); } });
  B.forEach((v, i) => { if (i) { o.push(dot(X(i), Y(v), C.sand)); o.push(t(X(i), Y(v) + 28, v.toFixed(1), { size: 14, weight: 700, anchor: 'middle' })); } });
  o.push(t(X(3) + 30, Y(24.5) - 2, 'Flask A:', { size: 14, weight: 700, fill: C.tealDark }));
  o.push(t(X(3) + 30, Y(24.5) + 16, 'germinating seeds', { size: 14, weight: 700, fill: C.tealDark }));
  o.push(t(X(3) + 30, Y(20.0) - 8, 'Flask B: boiled', { size: 14, weight: 700, fill: C.rust }));
  o.push(t(X(3) + 30, Y(20.0) + 10, '(dead) seeds', { size: 14, weight: 700, fill: C.rust }));
  return fin(o, 470, [
    'Flask A rises 24.5 − 20.0 = 4.5 °C in 3 days (1.5 °C per day). Flask B stays at about 20.',
    'Living seeds respire and some of the energy transferred heats the flask.',
    ['Flask B is the control; disinfectant stops microorganisms adding heat of their own.', { fill: C.tealDark }],
  ], 'Evidence that seeds release energy');
}

// ---------- 3. Exercise ----------
function exercise() {
  const o = [];
  o.push(box(310, 112, 280, 56, C.cream, C.olive, 'Exercise: more demand for energy in the muscles', 32, { weight: 700, size: 15 }, 19));
  const ch = [
    ['Heart rate increases', 'more blood flow to the muscles'],
    ['Rate and depth of breathing increase', ''],
    ['Glycogen stored in the muscles is converted back to glucose', ''],
  ];
  ch.forEach(([a, b], i) => {
    const x = 40 + i * 290;
    o.push(arrow(450, 170, x + 125, 218, { w: 2.5 }));
    o.push(box(x, 222, 250, 86, C.tealLight, C.tealDark, a + (b ? ': ' + b : ''), 28, { size: 15 }, 19));
    o.push(line(x + 125, 310, x + 125, 330, C.ink, 2.5));
  });
  o.push(line(165, 330, 745, 330, C.ink, 2.5));
  o.push(arrow(230, 330, 230, 352, { w: 2.5 }));
  o.push(arrow(670, 330, 670, 352, { w: 2.5 }));
  o.push(box(40, 354, 380, 70, '#dbe6f3', C.blue, 'Increased supply of glucose and oxygen to the muscles', 40, { weight: 700, size: 15 }, 19));
  o.push(box(480, 354, 380, 70, '#f3d9c8', C.rust, 'Increased rate of removal of carbon dioxide from the muscles', 40, { weight: 700, size: 15 }, 19));
  return fin(o, 448, [
    'Name the change, then link it to oxygen, glucose or carbon dioxide.',
    'If insufficient oxygen reaches the muscles, they respire anaerobically and lactic acid builds up.',
    ['An oxygen debt is repaid to oxidise the lactic acid to carbon dioxide and water.', { fill: C.tealDark }],
  ], 'How the body responds to exercise');
}

// ---------- 4. Recovery curve ----------
function recovery() {
  const o = [];
  const x0 = 120, y0 = 380, X = (m) => x0 + 30 + m * 100, Y = (v) => y0 - (v - 60) * 3;
  o.push(axes(x0, y0, 720, 290, '', 'Pulse / beats per minute'));
  o.push(t(x0 + 720 - 4, y0 + 52, 'Minutes after exercise', { size: 18, weight: 700, anchor: 'end' }));
  [60, 80, 100, 120, 140].forEach((v) => o.push(line(x0 - 6, Y(v), x0, Y(v), C.ink, 2) + t(x0 - 12, Y(v) + 5, String(v), { size: 14, anchor: 'end', fill: C.muted })));
  const pts = [[0, 136], [1, 118], [2, 101], [3, 88], [4, 78], [5, 72], [6, 70]];
  pts.forEach(([m]) => o.push(line(X(m), y0, X(m), y0 + 6, C.ink, 2) + t(X(m), y0 + 26, String(m), { size: 14, anchor: 'middle', fill: C.muted })));
  o.push(dash(x0, Y(70), x0 + 700, Y(70), C.rust));
  o.push(t(x0 + 698, Y(70) + 22, 'resting pulse 70', { size: 14, weight: 700, anchor: 'end', fill: C.rust }));
  o.push(path(pts.map(([m, v], i) => `${i ? 'L' : 'M'}${X(m)},${Y(v)}`).join(' '), { stroke: C.tealDark, w: 3.5 }));
  pts.forEach(([m, v]) => { o.push(dot(X(m), Y(v), C.mustard)); o.push(t(X(m) + 14, Y(v) - 12, String(v), { size: 14, weight: 700 })); });
  o.push(t(X(6) - 8, Y(70) - 40, 'recovery time 6 min', { size: 14, weight: 700, anchor: 'end', fill: C.tealDark }));
  return fin(o, 470, [
    'Resting pulse 70. Increase caused by exercise = 136 − 70 = 66 beats per minute (94 %).',
    'Recovery time = 6 minutes: the first reading back at the resting value.',
    ['Pulse falls fastest just after exercise and more slowly as it nears the resting rate.', { fill: C.tealDark }],
  ], 'Reading a recovery curve');
}

export const figures = [
  { name: '01-aerobic-vs-anaerobic', after: '## Anaerobic respiration in plants and microorganisms', svg: compare(),
    alt: 'Table comparing aerobic respiration, anaerobic respiration in muscle, and anaerobic respiration in plants and some microorganisms: equation, oxygen needed, breakdown of glucose and energy transferred.',
    caption: 'Aerobic and anaerobic respiration compared.' },
  { name: '02-seeds-warm-up', after: '## Respiration transfers energy', svg: seeds(),
    alt: 'Line graph of temperature over 3 days: flask A with germinating seeds rises from 20.0 to 24.5 degrees Celsius while flask B with boiled seeds stays near 20.',
    caption: 'Germinating seeds warm a flask; boiled seeds do not (the lesson’s invented data).' },
  { name: '03-body-during-exercise', after: '## The body during exercise', svg: exercise(),
    alt: 'Exercise increases demand for energy; heart rate, breathing and conversion of muscle glycogen to glucose all increase, raising the supply of glucose and oxygen and the removal of carbon dioxide.',
    caption: 'How the body responds to exercise.' },
  { name: '04-recovery-curve', after: '## Required practical: effects of exercise', svg: recovery(),
    alt: 'Line graph of pulse falling from 136 to 70 beats per minute over 6 minutes after exercise, reaching the resting pulse of 70.',
    caption: 'A recovery curve: pulse returns to its resting value after 6 minutes (the lesson’s invented data).' },
];
