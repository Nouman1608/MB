// Cambridge A Level Economics 9708, 1.1 Scarcity, choice and opportunity cost: the next best alternative, and what, how, for whom.
import { C, svg, box, arr, cap, panel, t } from '../cambridge-a-economics-helpers.mjs';

export const slug = 'cambridge-a-level-economics-9708-scarcity-choice-and-opportunity-cost';

function choices() {
  const o = [];
  o.push(cap(450, 128, 'Opportunity cost: the next best alternative only', C.tealDark, 20, 'middle'));
  o.push(box(30, 146, 260, 84, ['Best alternative', 'CHOSEN'], { fill: C.tealLight, size: 18 }));
  o.push(box(320, 146, 260, 84, ['Next best alternative', 'GIVEN UP: the opportunity cost'], { fill: C.sand, size: 16 }));
  o.push(box(610, 146, 260, 84, ['Third alternative', 'not counted'], { fill: '#fff', size: 18, weight: 400 }));
  o.push(arr(292, 188, 316, 188, 'ink'));
  o.push(t(450, 262, 'Never the sum of all the alternatives. Unrecoverable past spending does not count.', { size: 16, anchor: 'middle', weight: 700 }));

  o.push(cap(450, 322, 'The three basic questions of resource allocation', C.tealDark, 20, 'middle'));
  const q = [
    ['What?', ['Which goods and services,', 'in what quantities'], 'Consumer demand, government priorities'],
    ['How?', ['Which methods and', 'factor combinations'], 'Relative factor prices, technology'],
    ['For whom?', ['Who receives', 'the output'], 'Incomes, government policy, rationing'],
  ];
  q.forEach(([h, d, dep], i) => {
    const x = 30 + i * 290;
    o.push(box(x, 340, 270, 50, h, { fill: C.cream, size: 20 }));
    o.push(panel(x, 394, 270, 124, '#fff', C.panelEdge));
    d.forEach((s, k) => o.push(t(x + 135, 424 + k * 22, s, { size: 16, anchor: 'middle' })));
    o.push(t(x + 135, 478, 'Depends on:', { size: 13, anchor: 'middle', fill: C.muted }));
    o.push(t(x + 135, 498, dep.length > 34 ? dep : dep, { size: 12.5, anchor: 'middle', fill: C.muted }));
  });
  o.push(panel(30, 544, 840, 64, '#fff', C.panelEdge));
  o.push(t(450, 572, 'At the margin: compare the extra benefit of one more unit with its extra cost.', { size: 16, anchor: 'middle', weight: 700 }));
  o.push(t(450, 596, 'Keep going while extra benefit is at least as large as extra cost.', { size: 16, anchor: 'middle' }));
  return svg(900, 640, 'Scarcity forces choices', o.join('\n'));
}

export const figures = [
  { name: '01-opportunity-cost-and-allocation', after: '## 1.1.4 What, how and for whom', svg: choices(),
    alt: 'Three alternatives ranked: the best alternative is chosen, the next best is given up and is the opportunity cost, and the third is not counted. Below, the three basic questions of resource allocation: what (which goods and services, in what quantities), how (which methods and factor combinations) and for whom (who receives the output). At the margin, keep going while extra benefit is at least as large as extra cost.',
    caption: 'Opportunity cost is the next best alternative only; every economy must also decide what, how and for whom.' },
];
