// Figures for OCR A Level Business H431, Project management: Hartley Cafes critical path network.
import { C, svg, t, rect, fin, arrow, same } from './_ocr-bus-prodlc-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-project-management';

function network() {
  const acts = { A: 4, B: 5, C: 3, D: 6, E: 4, F: 2, G: 5, H: 3 };
  const pred = { A: [], B: ['A'], C: ['A'], D: ['B'], E: ['B', 'C'], F: ['D'], G: ['D', 'E'], H: ['F', 'G'] };
  const order = 'ABCDEFGH'.split('');
  const est = {}, ef = {};
  order.forEach((k) => { est[k] = Math.max(0, ...pred[k].map((p) => ef[p])); ef[k] = est[k] + acts[k]; });
  const dur = Math.max(...order.map((k) => ef[k]));
  const succ = {}; order.forEach((k) => (succ[k] = order.filter((s) => pred[s].includes(k))));
  const lft = {}, ls = {};
  [...order].reverse().forEach((k) => { lft[k] = succ[k].length ? Math.min(...succ[k].map((s) => ls[s])) : dur; ls[k] = lft[k] - acts[k]; });
  const tf = {}, ff = {};
  order.forEach((k) => { tf[k] = lft[k] - est[k] - acts[k]; ff[k] = (succ[k].length ? Math.min(...succ[k].map((s) => est[s])) : dur) - ef[k]; });
  // check against printed values
  same(dur, 23, 'dur');
  [['A', 0], ['B', 4], ['C', 4], ['D', 9], ['E', 9], ['F', 15], ['G', 15], ['H', 20]].forEach(([k, v]) => same(est[k], v, 'est' + k));
  same(tf.C, 4, 'tfC'); same(ff.C, 2, 'ffC'); same(tf.E, 2, 'tfE'); same(ff.E, 2, 'ffE'); same(tf.F, 3, 'tfF'); same(ff.F, 3, 'ffF');
  const crit = order.filter((k) => tf[k] === 0).join('');
  if (crit !== 'ABDGH') throw new Error('crit ' + crit);
  const nw = 124, nh = 106, gap = 50, x0 = 40;
  const col = { A: 0, B: 1, C: 1, D: 2, E: 2, F: 3, G: 3, H: 4 };
  const rowY = { top: 120, mid: 270, bot: 420 };
  const row = { A: 'mid', B: 'mid', C: 'bot', D: 'mid', E: 'bot', F: 'top', G: 'mid', H: 'mid' };
  const pos = (k) => ({ x: x0 + col[k] * (nw + gap), y: rowY[row[k]] });
  const o = [];
  // arrows first
  order.forEach((k) => pred[k].forEach((p) => {
    const a = pos(p), b = pos(k);
    const isCrit = tf[p] === 0 && tf[k] === 0 && p !== undefined && ['AB', 'BD', 'DG', 'GH'].includes(p + k);
    const so = { AC: 28, BE: 28, DF: -28 }[p + k] || 0, eo = { BE: -28, EG: 28, FH: -28 }[p + k] || 0;
    o.push(arrow(a.x + nw + 3, a.y + nh / 2 + so, b.x - 3, b.y + nh / 2 + eo, isCrit ? { color: C.rust, marker: 'ahR', w: 4 } : { color: C.ink, w: 3 }));
  }));
  order.forEach((k) => {
    const { x, y } = pos(k);
    const c = tf[k] === 0;
    o.push(rect(x, y, nw, nh, c ? '#f3d9c8' : C.tealLight, c ? C.rust : C.tealDark, 3, 12));
    o.push(t(x + nw / 2, y + 24, `${k}: ${acts[k]} days`, { size: 17, weight: 700, anchor: 'middle', fill: c ? C.rust : C.tealDark }));
    o.push(t(x + nw / 2, y + 47, `EST ${est[k]}   LFT ${lft[k]}`, { size: 14, anchor: 'middle' }));
    o.push(t(x + nw / 2, y + 71, `Total float ${tf[k]}`, { size: 14, weight: 700, anchor: 'middle' }));
    o.push(t(x + nw / 2, y + 93, `Free float ${ff[k]}`, { size: 14, anchor: 'middle' }));
  });
  // key
  o.push(rect(40, 540, 28, 20, '#f3d9c8', C.rust, 3, 5));
  o.push(t(78, 556, 'Critical (total float 0): A, B, D, G, H', { size: 15 }));
  o.push(rect(430, 540, 28, 20, C.tealLight, C.tealDark, 3, 5));
  o.push(t(468, 556, 'Not critical: C, E, F', { size: 15 }));
  return fin('Hartley Cafes: critical path analysis', o, 584, [
    'Project duration = 23 days (A 4 + B 5 + D 6 + G 5 + H 3)',
    'Total float = LFT − EST − duration',
    'Free float = smallest following EST − earliest finish',
  ]);
}

export const figures = [
  { name: '01-hartley-cpa', after: '## Worked example 2: critical path analysis', svg: network(),
    alt: 'Activity network for Hartley Cafes. A, 4 days, leads to B, 5 days, and C, 3 days. B leads to D, 6 days, and E, 4 days. C leads to E. D leads to F, 2 days, and G, 5 days. E leads to G. F and G lead to H, 3 days. Each box shows earliest start time, latest finish time, total float and free float. A, B, D, G and H have total float 0 and form the critical path of 23 days. C has total float 4 and free float 2, E has 2 and 2, F has 3 and 3.',
    caption: 'Hartley Cafes: the network with EST, LFT and float for each activity. The critical path A, B, D, G, H takes 23 days.' },
];
