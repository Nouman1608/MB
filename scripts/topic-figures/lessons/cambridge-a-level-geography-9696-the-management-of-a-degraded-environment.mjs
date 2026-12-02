// Figure for Cambridge A Level Geography 9696, 12.4 The management of a degraded environment: the case-study frame.
import { C, svg, tx, rect, card, arr } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-the-management-of-a-degraded-environment';
const W = 900;

function frame() {
  const o = [];
  o.push(rect(30, 110, 410, 275, '#ffffff', C.rust, 2.5, 14));
  o.push(tx(235, 140, 'Degradation', { size: 21, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(rect(460, 110, 410, 275, '#ffffff', C.tealDark, 2.5, 14));
  o.push(tx(665, 140, 'Response', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const b = (x, y, h, t, s, f, e) => o.push(card(x, y, 165, t, [[s, { size: 15 }]], { fill: f, edge: e, tfill: e, h, tsize: 18 }).svg);
  b(45, 165, 165, 'Causes', 'Ranked human and physical causes', '#f3d9c8', C.rust);
  b(260, 165, 165, 'Problems', 'Effects on health, livelihoods, ecosystems', '#f3d9c8', C.rust);
  b(475, 165, 165, 'Attempted solutions', 'Named programmes, dates, who led them', C.tealLight, C.tealDark);
  b(690, 165, 165, 'Issues', 'Cost, governance, conflict, physical limits, maintenance', C.tealLight, C.tealDark);
  o.push(tx(235, 362, 'Problems are consequences of degradation.', { size: 15, anchor: 'middle', weight: 700 }));
  o.push(tx(665, 362, 'Issues are difficulties in fixing it.', { size: 15, anchor: 'middle', weight: 700 }));
  o.push(arr(212, 247, 256, 247, { w: 3 }));
  o.push(arr(427, 247, 471, 247, { w: 3 }));
  o.push(arr(642, 247, 686, 247, { w: 3 }));
  o.push(card(250, 415, 400, 'Evaluation', [['Criteria-based judgement by place, group and time', { size: 16 }]], { fill: C.cream, edge: C.olive, tfill: C.olive, tsize: 19, h: 90 }).svg);
  o.push(arr(665, 388, 600, 413, { w: 3 }));
  return svg(W, 530, 'Frame for a degraded-environment case study', o.join(''));
}

export const figures = [
  { name: '01-case-study-frame', after: '## Unpacking the syllabus wording', svg: frame(),
    alt: 'Case-study frame in two groups. Degradation: causes (ranked human and physical causes) and problems (effects on health, livelihoods and ecosystems); problems are consequences of degradation. Response: attempted solutions (named programmes, dates, who led them) and issues (cost, governance, conflict, physical limits, maintenance); issues are difficulties in fixing it. Below, evaluation: a criteria-based judgement by place, group and time.',
    caption: 'Keep problems (consequences of degradation) separate from issues (difficulties in fixing it), then evaluate.' },
];
