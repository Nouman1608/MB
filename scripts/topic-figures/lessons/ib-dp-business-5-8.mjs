// Figures for IB DP Business 5.8 Research and development (HL).
// Content is the lesson's own six-stage pipeline and definitions; no example numbers.
import { C, t, arrow, fin, box, row, rect } from './_ibdp-business-helpers.mjs';

export const slug = 'ib-dp-business-5-8';

function pipeline() {
  const o = [];
  const stages = [
    ['1', 'Idea generation', 'Staff, customers, research teams, observation'],
    ['2', 'Screening', 'Against objectives, budget and capability'],
    ['3', 'Concept testing', 'With potential customers'],
    ['4', 'Prototype', 'Development of a working prototype'],
    ['5', 'Test marketing', 'In a limited area or group'],
    ['6', 'Launch', 'Full launch'],
  ];
  const cols = ['#dce9e7', '#d5e3df', '#cde0db', '#c5dcd6', '#bdd8d1', '#b5d3cf'];
  let y = 104;
  stages.forEach(([n, a, b], i) => {
    const w = 800 - i * 100;
    const x = 50 + (800 - w) / 2;
    o.push(rect(x, y, w, 62, cols[i], C.tealDark, 3, 12));
    o.push(t(450, y + 27, `${n}. ${a}`, { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark }));
    o.push(t(450, y + 50, b, { size: 15, anchor: 'middle' }));
    y += 72;
  });
  o.push(t(450, y + 14, 'Weaker ideas are dropped at each stage', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
  return fin('The R&amp;D pipeline narrows ideas', o, y + 36, [
    'Most ideas fail at some stage, so the few launched products must cover the cost of the failures.',
    'That is why R&amp;D spending is certain but the return is uncertain.',
    'Research discovers knowledge; development makes it usable; innovation is commercial success.',
  ]);
}

export const figures = [
  { name: '01-rd-pipeline', after: '## How an R&D pipeline narrows ideas', svg: pipeline(),
    alt: 'Funnel of six stages that narrows from idea generation, through screening, concept testing, prototype development and test marketing, to full launch. Weaker ideas are dropped at each stage. Most ideas fail, so the few launched products must cover the cost of the failures.',
    caption: 'The R&D pipeline: six stages, with weaker ideas dropped at each one.' },
];
