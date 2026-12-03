// Figures for OxfordAQA IGCSE Psychology 9218, Bystander intervention factors. Content is the lesson's own.
import { C, svg, t, panel } from '../style.mjs';
import { dot, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-psychology-9218-bystander-intervention-factors';
const W = 900;

function model() {
  const o = [];
  const heads = [['1', 'Notice'], ['2', 'Interpret as', 'emergency'], ['3', 'Accept', 'responsibility'], ['4', 'Know how', 'to help'], ['5', 'Decide', 'to help']];
  const rows = [
    ['Presence of others', 'social', [2, 3]],
    ['Cost of helping', 'social', [5]],
    ['Similarity to victim', 'dispositional', [3, 5]],
    ['Expertise', 'dispositional', [2, 3, 4]],
  ];
  const lx = 50, lw = 240, cx0 = 300, cw = 110, hy = 116, hh = 64, rh = 56;
  o.push(t(450, 104, 'Latané and Darley’s five steps: a “no” at any step means no help', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
  heads.forEach((h, i) => {
    const x = cx0 + i * cw;
    o.push(panel(x + 3, hy, cw - 6, hh, C.cream, C.olive));
    o.push(t(x + cw / 2, hy + 24, `${h[0]}. ${h[1]}`, { size: 14, weight: 700, anchor: 'middle' }));
    if (h[2]) o.push(t(x + cw / 2, hy + 44, h[2], { size: 14, weight: 700, anchor: 'middle' }));
  });
  rows.forEach(([lab, kind, steps], r) => {
    const y = hy + hh + 10 + r * rh;
    const soc = kind === 'social';
    o.push(panel(lx, y, 800, rh - 8, soc ? C.tealLight : '#ffffff', soc ? C.tealDark : C.panelEdge));
    o.push(t(lx + 14, y + 22, lab, { size: 16, weight: 700 }));
    o.push(t(lx + 14, y + 40, kind, { size: 13, fill: C.muted }));
    steps.forEach((s) => o.push(dot(cx0 + (s - 1) * cw + cw / 2, y + (rh - 8) / 2, soc ? C.tealDark : C.mustard, 11)));
  });
  const ny = hy + hh + 10 + rows.length * rh + 14;
  const n = note(50, ny, 800, [
    'Effect on helping',
    'Presence of others: less and slower help. Cost of helping: high cost, less or indirect help.',
    ['Similarity to victim: more help for “one of us”. Expertise: more help, with less risk.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, ny + n.height + 40, 'Which step does each factor affect?', o.join('\n'));
}

export const figures = [
  {
    name: '01-factors-by-step',
    after: '## How the factors interact',
    svg: model(),
    alt: 'Grid of the four bystander factors against the five decision steps. Presence of others affects interpreting and accepting responsibility; cost of helping affects deciding; similarity to the victim affects accepting responsibility and deciding; expertise affects interpreting, accepting responsibility and knowing how.',
    caption: 'Each factor works at particular steps of Latané and Darley’s decision model.',
  },
];
