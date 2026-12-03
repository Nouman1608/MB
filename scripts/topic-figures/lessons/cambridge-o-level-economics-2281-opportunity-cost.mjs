// Figure for Cambridge O Level Economics 2281, Opportunity cost (1.3): next best alternative and the goods formula.
import { C, svg, t, arrow, rect, lbox, BLUE, ORANGE, W } from './_cambridge-o-level-economics-helpers.mjs';

export const slug = 'cambridge-o-level-economics-2281-opportunity-cost';

function oc() {
  const o = [];
  o.push(t(60, 110, 'Rank the options: only the second is the cost', { size: 19, weight: 700 }));
  const rows = [
    ['1st', 'The option chosen', C.tealLight, C.tealDark, 'the decision made'],
    ['2nd', 'The next best alternative', ORANGE, C.rust, 'this is the opportunity cost'],
    ['3rd', 'Other options', '#ffffff', C.panelEdge, 'not counted'],
    ['4th', 'Other options', '#ffffff', C.panelEdge, 'not counted'],
  ];
  rows.forEach(([rank, label, fill, edge, tag], i) => {
    const y = 128 + i * 78;
    o.push(rect(60, y, 440, 64, fill, edge, i === 1 ? 4 : 3, 12));
    o.push(t(80, y + 40, rank, { size: 22, weight: 700, fill: edge === C.panelEdge ? C.muted : edge }));
    o.push(t(140, y + 30, label, { size: 18, weight: 700 }));
    o.push(t(140, y + 52, tag, { size: 15, fill: C.muted }));
  });
  o.push(lbox(540, 128, 320, 130, 'In goods', ['Opportunity cost of 1 unit of X', '= amount of Y given up', '÷ amount of X gained'], { fill: BLUE, edge: C.blue, size: 17 }));
  o.push(lbox(540, 276, 320, 108, 'Two directions', ['Cost of X in terms of Y and cost', 'of Y in terms of X are reciprocals'], { fill: C.cream, edge: C.olive, size: 16 }));
  o.push(lbox(540, 402, 320, 130, 'Not money cost', ['Money cost is what you pay.', 'Opportunity cost is what you', 'give up.'], { fill: '#ffffff', edge: C.tealDark, size: 16 }));
  o.push(rect(60, 456, 440, 76, '#ffffff', C.panelEdge, 2.5, 12));
  o.push(t(80, 486, 'Next, best, forgone: not every alternative,', { size: 16 }));
  o.push(t(80, 510, 'and given up, not just delayed.', { size: 16 }));
  return svg(W, 560, 'Opportunity cost: the next best alternative forgone', o.join('\n'));
}

export const figures = [
  { name: '01-next-best-alternative', after: '### Worked example 1: picking out the next best alternative', svg: oc(),
    alt: 'Diagram ranking four options. The first-ranked option is the one chosen and the second-ranked option, the next best alternative, is the opportunity cost. The third and fourth options are not counted. Side panels give the goods formula, opportunity cost of one unit of X equals the amount of Y given up divided by the amount of X gained, say the two directions are reciprocals, and say money cost is not opportunity cost.',
    caption: 'Only the next best alternative is the opportunity cost.' },
];
