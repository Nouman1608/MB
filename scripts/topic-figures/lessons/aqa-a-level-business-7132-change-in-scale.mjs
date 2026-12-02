// Figures for AQA A-level Business 7132, 3.8.1 Change in scale (types of integration and the examples printed in the notes).
import { C, svg, box, arrow, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-change-in-scale';

function integration() {
  const o = [];
  const H = 118;
  const mk = (x, y, title, body, tone, w = 260) => box(x, y, w, { title, body, tone, h: H }).svg;
  o.push(mk(320, 100, 'Horizontal', ['Same stage, same industry', 'Example: two supermarkets'], 'blue'));
  o.push(mk(20, 290, 'Backward (vertical)', ['Earlier in the supply chain (towards suppliers)', 'Example: a bakery buys a flour mill'], 'cream', 240));
  o.push(mk(320, 290, 'The firm', ['Choosing a direction of growth by external integration'], 'teal'));
  o.push(mk(640, 290, 'Forward (vertical)', ['Later in the supply chain (towards customers)', 'Example: a brewer buys pubs'], 'cream', 240));
  o.push(mk(320, 480, 'Conglomerate', ['Unrelated industry', 'Example: a food firm buys a hotel'], 'rust'));
  o.push(arrow(450, 292, 450, 222, { w: 3 }));
  o.push(arrow(318, 349, 264, 349, { w: 3 }));
  o.push(arrow(582, 349, 636, 349, { w: 3 }));
  o.push(arrow(450, 410, 450, 478, { w: 3 }));
  return fin('Types of integration', o, 630, [
    'Backward = towards suppliers; forward = towards customers.',
    'A merger is an agreement to combine; a takeover is a purchase.',
  ]);
}

export const figures = [
  { name: '01-types-of-integration', after: '## Types of growth (integration)', svg: integration(),
    alt: 'Diagram of four types of integration around the firm. Horizontal: same stage, same industry, such as two supermarkets. Backward: earlier in the supply chain, such as a bakery buying a flour mill. Forward: later in the supply chain, such as a brewer buying pubs. Conglomerate: an unrelated industry, such as a food firm buying a hotel.',
    caption: 'Types of integration: horizontal, backward, forward and conglomerate.' },
];
