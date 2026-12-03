// Figure for Cambridge O Level Economics 2281, The nature of the economic problem (1.1).
import { C, svg, t, arrow, rect, lbox, down, BLUE, ORANGE, W } from './_cambridge-o-level-economics-helpers.mjs';

export const slug = 'cambridge-o-level-economics-2281-the-nature-of-the-economic-problem';

function problem() {
  const o = [];
  o.push(lbox(40, 100, 270, 120, 'Finite resources', ['land, labour, capital', 'and enterprise are limited'], { fill: C.tealLight, edge: C.tealDark }));
  o.push(lbox(590, 100, 270, 120, 'Unlimited wants', ['satisfying one want leads', 'to another'], { fill: C.cream, edge: C.olive }));
  o.push(rect(350, 120, 200, 80, '#ffffff', C.ink, 3.5, 14), t(450, 170, 'Scarcity', { size: 26, weight: 700, anchor: 'middle' }));
  o.push(arrow(312, 160, 346, 160, { w: 3.5 }), arrow(588, 160, 554, 160, { w: 3.5 }));
  o.push(down(450, 204, 244));
  o.push(rect(350, 248, 200, 60, BLUE, C.blue, 3, 14), t(450, 288, 'Choice', { size: 24, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(down(450, 312, 350));
  o.push(rect(210, 354, 480, 66, ORANGE, C.rust, 3, 14));
  o.push(t(450, 385, 'Every choice means giving something up:', { size: 18, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(450, 409, 'the opportunity cost', { size: 18, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(450, 468, 'Who faces the problem, and what is scarce for them', { size: 19, weight: 700, anchor: 'middle' }));
  const cards = [['Consumers', 'income, time'], ['Workers', 'time, skills, energy'], ['Producers', 'land, labour, capital,', 'finance'], ['Governments', 'tax revenue, borrowing']];
  cards.forEach(([h, ...ls], i) => o.push(lbox(40 + i * 210, 484, 200, 100, h, ls, { size: 15, hsize: 18, fill: '#ffffff', edge: C.tealDark })));
  return svg(W, 614, 'The economic problem: scarcity forces choice', o.join('\n'));
}

export const figures = [
  { name: '01-scarcity-and-choice', after: '## 1.1.1 The economic problem', svg: problem(),
    alt: 'Flow diagram. Finite resources and unlimited wants lead to scarcity, which forces choice, and every choice means giving something up, the opportunity cost. Below, four decision makers and what is scarce for each: consumers have limited income and time, workers have limited time, skills and energy, producers have limited land, labour, capital and finance, and governments have limited tax revenue and borrowing.',
    caption: 'Finite resources and unlimited wants create scarcity, which forces choice.' },
];
