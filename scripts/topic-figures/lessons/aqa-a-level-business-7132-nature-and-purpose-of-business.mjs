// Figures for AQA A-level Business 7132, 3.1.1 Nature and purpose of business (how profit is built up).
import { C, svg, t, box, arrow, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-nature-and-purpose-of-business';

function profit() {
  const o = [];
  o.push(box(40, 120, 220, { title: 'Revenue', body: ['price × quantity sold', '(turnover, sales)'], tone: 'teal', h: 130 }).svg);
  o.push(t(300, 196, '−', { size: 44, weight: 700, anchor: 'middle' }));
  o.push(box(340, 120, 220, { title: 'Total costs', body: ['fixed costs + variable costs'], tone: 'rust', h: 130 }).svg);
  o.push(t(600, 196, '=', { size: 44, weight: 700, anchor: 'middle' }));
  o.push(box(640, 120, 220, { title: 'Profit', body: ['revenue − total costs'], tone: 'cream', h: 130 }).svg);
  o.push(box(40, 290, 385, { title: 'Fixed costs', body: ['Do not change with output in the short run (rent, salaries, insurance)'], tone: 'blue', h: 120 }).svg);
  o.push(box(475, 290, 385, { title: 'Variable costs', body: ['Change directly with output (materials, packaging, piece-rate pay)'], tone: 'blue', h: 120 }).svg);
  return fin('How profit is measured', o, 440, [
    'Total costs = fixed costs + (variable cost per unit × quantity).',
    'Profit is a small residual: a 10% change in price, costs or volume',
    'changes it by much more than 10%.',
    'Revenue is not profit, and profit is not cash.',
  ]);
}

export const figures = [
  { name: '01-profit-build-up', after: '## Measuring profit: how sensitive is it?', svg: profit(),
    alt: 'Profit equals revenue minus total costs. Revenue is price times quantity sold. Total costs are fixed costs plus variable costs. Fixed costs do not change with output in the short run; variable costs change directly with output.',
    caption: 'How profit is measured: revenue, fixed costs and variable costs.' },
];
