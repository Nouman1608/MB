// Figures for Cambridge O Level Physics 5054, Radioactivity (5.2). Penetration of alpha, beta and gamma as in the notes and lesson.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'cambridge-o-level-physics-5054-radioactivity';
const W = 900;

function penetration() {
  const o = [];
  const rows = [['α', 'alpha', 220, C.rust], ['β', 'beta', 300, C.blue], ['γ', 'gamma', 380, C.tealDark]];
  const barriers = [[400, 10, ['Paper', ''], ['#ffffff', C.rockDark]], [540, 24, ['Aluminium', 'few mm'], ['#c3ccd1', C.ink]], [680, 56, ['Lead', 'thick (or concrete)'], ['#8a96a0', C.ink]]];
  // source
  o.push(rect(70, 180, 80, 240, '#dfe5e8', C.ink, 3, 8));
  o.push(t(110, 304, 'source', { size: 17, weight: 700, anchor: 'middle' }));
  // barriers
  barriers.forEach(([x, w, [nm, det], [f, e]], i) => {
    o.push(rect(x, 160, w, 280, f, e, 2.5));
    o.push(t(x + w / 2, 128, nm, { size: 17, weight: 700, anchor: 'middle' }));
    if (det) o.push(t(x + w / 2, 148, det, { size: 15, anchor: 'middle', fill: C.muted }));
  });
  // rays
  rows.forEach(([g, name, y, col], i) => {
    o.push(t(188, y + 6, g, { size: 24, weight: 700, anchor: 'middle', fill: col }));
  });
  o.push(arrow(205, 220, 396, 220, { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(arrow(205, 300, 536, 300, { color: C.blue, marker: 'ah', w: 4 }));
  o.push(arrow(205, 380, 676, 380, { color: C.tealDark, marker: 'ahT', w: 4 }));
  o.push(arrow(740, 380, 830, 380, { color: C.tealDark, marker: 'ahT', w: 2, dash: '7 6' }));
  // stop labels
  o.push(t(212, 246, 'stopped by paper', { size: 15, weight: 700, fill: C.rust }));
  o.push(t(212, 266, 'or a few cm of air', { size: 15, weight: 700, fill: C.rust }));
  o.push(t(212, 326, 'stopped by a few mm', { size: 15, weight: 700, fill: C.blue }));
  o.push(t(212, 346, 'of aluminium', { size: 15, weight: 700, fill: C.blue }));
  o.push(t(746, 410, 'reduced,', { size: 15, weight: 700, fill: C.tealDark }));
  o.push(t(746, 430, 'not stopped', { size: 15, weight: 700, fill: C.tealDark }));
  const n = note(60, 470, 780, [
    'Penetration: α least, β medium, γ most.',
    ['Ionising power is the other way round: α strong, β medium, γ weak.', { fill: C.tealDark, weight: 700 }],
    'Identify a source by the corrected count rate with no absorber, then paper, aluminium and lead.',
  ]);
  o.push(n.svg);
  return svg(W, 470 + n.height + 36, 'Penetration of alpha, beta and gamma radiation', o.join('\n'));
}

export const figures = [
  { name: '01-penetration', after: '## 5.2.2 The three types of emission', svg: penetration(),
    alt: 'Three arrows from a radioactive source meet barriers of paper, a few millimetres of aluminium and thick lead. Alpha is stopped by paper or a few centimetres of air. Beta passes the paper but is stopped by a few millimetres of aluminium. Gamma passes both and is only reduced by thick lead or concrete. Alpha is the most strongly ionising and gamma the least.',
    caption: 'Alpha is stopped by paper, beta by aluminium, and gamma is only reduced by thick lead.' },
];
