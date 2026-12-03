// Figure for Cambridge A Level Geography 9696, 9.4 Sustainable management in hazardous environments: the evaluation frameworks.
import { C, svg, tx, card } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-sustainable-management-in-hazardous-environments';
const W = 900;

function frameworks() {
  const o = [];
  o.push(tx(250, 118, 'Disaster management cycle', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const nodes = [
    ['Mitigation', 250, 190, '#dfe9f6', C.blue],
    ['Preparedness', 400, 300, C.tealLight, C.tealDark],
    ['Response', 250, 410, '#f3d9c8', C.rust],
    ['Recovery', 100, 300, C.cream, C.olive],
  ];
  nodes.forEach(([s, cx, cy, f, e]) => o.push(card(cx - 75, cy - 27, 150, '', [[s, { size: 18, weight: 700, fill: e }]], { fill: f, edge: e, h: 54 }).svg));
  const cur = (d) => `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round" marker-end="url(#ah)"/>`;
  o.push(cur('M327,190 Q400,190 400,269'));
  o.push(cur('M400,331 Q400,410 327,410'));
  o.push(cur('M173,410 Q100,410 100,331'));
  o.push(cur('M100,269 Q100,190 173,190'));
  const a = card(520, 110, 350, 'Three approaches', [
    ['Modify the event', { size: 17 }], ['Modify vulnerability', { size: 17 }], ['Modify the loss', { size: 17 }],
  ], { fill: '#ffffff', edge: C.tealDark, tfill: C.tealDark, tsize: 20 });
  o.push(a.svg);
  const b = card(520, 110 + a.h + 24, 350, 'Four tests for any solution', [
    ['Is it effective?', { size: 17 }], ['Is it affordable?', { size: 17 }], ['Is it fair?', { size: 17 }], ['Is it resilient?', { size: 17 }],
  ], { fill: '#ffffff', edge: C.rust, tfill: C.rust, tsize: 20 });
  o.push(b.svg);
  return svg(W, 480, 'Frameworks for judging hazard management', o.join('\n'));
}

export const figures = [
  { name: '01-hazard-frameworks', after: '## Frameworks for evaluating management', svg: frameworks(),
    alt: 'The disaster management cycle as four stages in a loop: mitigation, preparedness, response and recovery. Beside it, three approaches: modify the event, modify vulnerability and modify the loss. Four tests for any solution: effective, affordable, fair and resilient.',
    caption: 'The disaster management cycle, the three approaches and the four tests for judging a solution.' },
];
