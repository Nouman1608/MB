// Figures for OCR A Level Business H431, Mission statement: the planning chain and the four parts of a statement.
import { C, svg, t, arrow, box, row, table, fin } from './_ocr-bus-1-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-mission-statement';

function chain() {
  const o = [];
  o.push(t(50, 104, 'Where the mission sits in the planning chain', { size: 19, weight: 700, fill: C.tealDark }));
  const w = 140, gap = 25;
  const r = row(50, 122, [w, w, w], [
    { title: 'Mission', body: ['Why we exist, what we do, for whom. No figures, no deadline'], tone: 'cream', tsize: 17, size: 14 },
    { title: 'Aims', body: ['Broad intentions that follow from the mission'], tsize: 17, size: 14 },
    { title: 'Objectives', body: ['Measurable, time-bound targets that serve an aim'], tsize: 17, size: 14 },
  ], gap);
  const bs = [3, 4].map((i) => box(50 + i * (w + gap), 122 + (r.h - 60) / 2, w, { title: i === 3 ? 'Strategy' : 'Tactics', body: [], tsize: 17, h: 60 }).svg);
  o.push(...bs);
  r.xs.push(50 + 3 * (w + gap), 50 + 4 * (w + gap));
  o.push(r.svg);
  const cy = 122 + r.h / 2;
  r.xs.slice(0, 4).forEach((x) => o.push(arrow(x + w + 2, cy, x + w + gap - 2, cy, { color: C.tealDark, marker: 'ahT', w: 3 })));
  const y = 122 + r.h + 36;
  o.push(t(50, y, 'The four parts a mission statement can contain', { size: 19, weight: 700, fill: C.tealDark }));
  const tb = table(50, y + 14, [{ w: 150, bold: true }, { w: 260 }, { w: 390 }], [
    ['Part', 'Question it answers', 'Effect on decisions'],
    ['Purpose', 'Why do we exist?', 'Sets what success means'],
    ['Scope', 'Which products, customers, places?', 'Rules out moves outside the scope'],
    ['Values', 'What do we believe in?', 'Guides choices between options of similar profit'],
    ['Standards of behaviour', 'How do our people act?', 'Shapes service, training and targets'],
  ], { size: 16 });
  o.push(tb.svg);
  return fin('The mission statement', o, y + 14 + tb.h + 26, [
    'A mission statement is short and public; it is revised rarely.',
    'More parts means more guidance, but also less flexibility.',
  ]);
}

export const figures = [
  { name: '01-chain-parts', after: '## The parts of a mission statement', svg: chain(),
    alt: 'Top: the planning chain runs from mission, to aims, to objectives, to strategy, to tactics. The mission states why the business exists, what it does and for whom, with no figures and no deadline. Aims are broad intentions that follow from the mission. Objectives are measurable, time-bound targets. Bottom: a table of the four parts a mission statement can contain. Purpose asks why we exist and sets what success means. Scope asks which products, customers and places and rules out moves outside it. Values ask what we believe in and guide choices between options of similar profit. Standards of behaviour ask how our people act and shape service, training and targets.',
    caption: 'Where the mission statement sits in the planning chain, and the four parts it can contain.' },
];
