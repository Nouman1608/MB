// Figures for AQA A-level Business 7132, 3.7.3 Employer-employee relations (cost of a dispute: payroll £3m).
import { C, svg, box, arrow, fin, steps } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-employer-employee-relations';

function dispute() {
  const o = [];
  const bw = 250, H = 104, y1 = 110;
  const mk = (x, y, title, body, tone) => box(x, y, bw, { title, body, tone, h: H }).svg;
  o.push(mk(40, y1, 'Lost gross profit', ['Sales lost £210,000 × 35% margin', '£73,500'], 'rust'));
  o.push(mk(325, y1, 'Add compensation', ['£15,000', 'Total £88,500'], 'rust'));
  o.push(mk(610, y1, 'Less wages saved', ['£16,000', 'Net cost of the strike £72,500'], 'rust'));
  o.push(arrow(292, y1 + 52, 323, y1 + 52, { w: 3 }));
  o.push(arrow(577, y1 + 52, 608, y1 + 52, { w: 3 }));
  o.push(box(40, 260, 820, { title: 'Pay offer against settlement (payroll £3m)', body: ['Union asks 4% (£120,000); employer offers 2% (£60,000): a gap of £60,000 a year.', 'A 3% settlement costs £90,000 a year, £30,000 more than the offer.'], tone: 'blue', h: 120 }).svg);
  return fin('Cost of a dispute against cost of a settlement', o, 410, [
    'The strike’s net cost is about 2.4 times the extra annual cost of a 3% settlement.',
    'But a pay rise is permanent and a strike cost is one-off.',
    'The strike figure also ignores lasting damage to trust and morale.',
  ]);
}

export const figures = [
  { name: '01-dispute-cost', after: '### Worked example: the cost of a dispute', svg: dispute(),
    alt: 'Cost of a strike: lost gross profit of £73,500, plus compensation of £15,000 gives £88,500, less wages saved of £16,000 gives a net cost of £72,500. A 3 percent settlement on a £3 million payroll costs £90,000 a year, £30,000 more than the 2 percent offer.',
    caption: 'The cost of a strike compared with the cost of a settlement.' },
];
