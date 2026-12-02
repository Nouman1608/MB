// Figures for AQA A-level Business 7132, 3.2.2 External environment: competitive environment (Porter's five forces).
import { C, svg, box, arrow, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-external-environment-competitive-environment';

function forces() {
  const o = [];
  const w = 260, H = 150;
  const mk = (x, y, title, body, tone) => box(x, y, w, { title, body, tone, h: H, size: 14 }).svg;
  o.push(mk(320, 100, 'Threat of new entrants', ['Stronger when: low start-up costs; no brand loyalty; no patents or licences'], 'blue'));
  o.push(mk(30, 300, 'Supplier power', ['Stronger when: few suppliers; unique input; high switching costs'], 'cream'));
  o.push(mk(320, 300, 'Rivalry', ['Stronger when: many similar rivals; slow growth; high fixed costs'], 'rust'));
  o.push(mk(610, 300, 'Buyer power', ['Stronger when: few large buyers; standard products; low switching costs'], 'cream'));
  o.push(mk(320, 500, 'Threat of substitutes', ['Stronger when: close alternatives at lower price or better quality'], 'blue'));
  o.push(arrow(450, 252, 450, 298, { w: 3 }));
  o.push(arrow(292, 375, 318, 375, { w: 3 }));
  o.push(arrow(608, 375, 582, 375, { w: 3 }));
  o.push(arrow(450, 498, 450, 452, { w: 3 }));
  return fin('Porter’s five forces', o, 680, [
    'Strong forces move profit away from the industry.',
    'It goes to customers, suppliers, rivals and new entrants; substitutes cap prices.',
    'Rank the forces for the case rather than calling every force strong.',
  ]);
}

export const figures = [
  { name: '01-five-forces', after: '## The five forces', svg: forces(),
    alt: 'Diagram of Porter’s five forces around industry rivalry: threat of new entrants above, supplier power to the left, buyer power to the right and threat of substitutes below, each with when it is stronger.',
    caption: 'Porter’s five forces and when each is stronger.' },
];
