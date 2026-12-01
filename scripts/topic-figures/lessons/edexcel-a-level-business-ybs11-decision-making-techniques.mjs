// Figure for Edexcel A-level Business YBS11, Decision-making techniques: critical path network (worked example 4).
import { C, svg, t, arrow } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'edexcel-a-level-business-ybs11-decision-making-techniques';
const W = 900;

function network() {
  const o = [];
  const box = (x, y, w, id, dur, est, lft, fl) => {
    const crit = fl === 0;
    o.push(rect(x, y, w, 120, crit ? '#f3d9c8' : C.tealLight, crit ? C.rust : C.tealDark, crit ? 4 : 3, 14));
    o.push(t(x + w / 2, y + 36, `${id}: ${dur} weeks`, { size: 20, weight: 700, anchor: 'middle' }));
    o.push(t(x + w / 2, y + 66, `EST ${est}, LFT ${lft}`, { size: 17, anchor: 'middle' }));
    o.push(t(x + w / 2, y + 96, `float ${fl}`, { size: 17, weight: 700, anchor: 'middle', fill: crit ? C.rust : C.tealDark }));
  };
  box(30, 240, 140, 'A', 3, 0, 3, 0);
  box(250, 130, 150, 'B', 4, 3, 7, 0);
  box(250, 350, 150, 'C', 2, 3, 9, 4);
  box(480, 130, 150, 'D', 5, 7, 12, 0);
  box(480, 350, 150, 'E', 3, 5, 12, 4);
  box(710, 240, 160, 'F', 2, 12, 14, 0);
  const a = (x1, y1, x2, y2, crit) => o.push(arrow(x1, y1, x2, y2, { color: crit ? C.rust : C.tealDark, marker: crit ? 'ahR' : 'ahT', w: 3.5 }));
  a(172, 285, 246, 205, true);
  a(172, 315, 246, 395, false);
  a(402, 190, 476, 190, true);
  a(402, 410, 476, 410, false);
  a(632, 205, 706, 275, true);
  a(632, 395, 706, 325, false);
  o.push(t(450, 108, 'Critical path (zero float) in red', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
  const n = note(60, 500, 780, [
    'Critical path A, B, D, F: 3 + 4 + 5 + 2 = 14 weeks.',
    ['A delay to any of these activities delays the whole project.', { fill: C.rust }],
    ['C and E each have 4 weeks of float, so resources can be moved from them.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 500 + n.height + 40, 'Critical path analysis: worked example 4', o.join('\n'));
}

export const figures = [
  { name: '01-critical-path-network', after: '## Critical path analysis', svg: network(),
    alt: 'Network diagram of six activities. A, 3 weeks, earliest start 0, latest finish 3, float 0, leads to B and C. B, 4 weeks, start 3, finish 7, float 0, leads to D. C, 2 weeks, start 3, finish 9, float 4, leads to E. D, 5 weeks, start 7, finish 12, float 0, and E, 3 weeks, start 5, finish 12, float 4, both lead to F. F, 2 weeks, start 12, finish 14, float 0. The critical path A, B, D, F takes 14 weeks.',
    caption: 'The critical path A, B, D, F has zero float and takes 14 weeks; C and E each have 4 weeks of float.' },
];
