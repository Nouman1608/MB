// Figures for AQA A-level Business 7132, 3.7.3 Internal position: overall performance (Elkington's Triple Bottom Line).
import { C, svg, box, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-internal-position-overall-performance';

function tbl() {
  const o = [];
  const mk = (x, title, body, tone) => box(x, 110, 260, { title, body, tone, h: 100 }).svg;
  o.push(mk(40, 'Profit', ['Economic return'], 'teal'));
  o.push(mk(320, 'People', ['Employees, customers, communities, fair treatment'], 'cream'));
  o.push(mk(600, 'Planet', ['Energy, emissions, waste, resources'], 'blue'));
  o.push(box(40, 240, 820, { title: 'Value and limits', body: ['Value: a wider view of success; protects reputation; meets stakeholder pressure.', 'Limits: people and planet are hard to measure and compare; the three can conflict; reporting can be selective; survival still needs profit.'], tone: 'white', anchor: 'start', h: 130 }).svg);
  return fin('Elkington’s Triple Bottom Line', o, 400, [
    'The Triple Bottom Line adds to profit; it does not replace it.',
  ]);
}

export const figures = [
  { name: '01-triple-bottom-line', after: '### Elkington\'s Triple Bottom Line', svg: tbl(),
    alt: 'Elkington’s Triple Bottom Line: profit (economic return), people (employees, customers, communities, fair treatment) and planet (energy, emissions, waste, resources), with its value and limits.',
    caption: 'The Triple Bottom Line: profit, people and planet.' },
];
