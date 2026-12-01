// Figures for IB DP Business 5.2 Operations methods.
// Content is the lesson's own volume and variety grid; no example numbers.
import { C, t, arrow, fin, box, row } from './_ibdp-business-helpers.mjs';

export const slug = 'ib-dp-business-5-2';

function grid() {
  const o = [];
  const x0 = 210, w = 310, h = 96;
  const y0 = 150;
  o.push(t(x0 + w / 2, y0 - 16, 'Low variety', { size: 18, weight: 700, anchor: 'middle' }), t(x0 + w * 1.5 + 10, y0 - 16, 'High variety', { size: 18, weight: 700, anchor: 'middle' }));
  ['High volume', 'Medium volume', 'Low volume'].forEach((l, i) => o.push(t(x0 - 14, y0 + i * (h + 10) + h / 2 + 6, l, { size: 18, weight: 700, anchor: 'end' })));
  const cell = (c, r, title, body, tone, span = 1) => box(x0 + c * (w + 10), y0 + r * (h + 10), w * span + (span - 1) * 10, { title, body, tone, h, size: 14 }).svg;
  o.push(cell(0, 0, 'Mass/flow production', 'Continuous output of a standardized product.', 'teal'));
  o.push(cell(1, 0, 'Mass customization', 'Standard modules combined into a personalized version.', 'blue'));
  o.push(cell(0, 1, 'Batch production', 'A group of identical items made together, then equipment is reset.', 'cream', 2));
  o.push(cell(0, 2, 'Small batches', 'of a standard item', 'white'));
  o.push(cell(1, 2, 'Job production', 'One unique item made to a customer\'s specification.', 'rust'));
  return fin('Placing each method: volume and variety', o, y0 + 3 * (h + 10) + 20, [
    'As volume rises, equipment and set-up costs are spread over more units.',
    'As variety rises, the business needs flexibility: skilled labour, adaptable machines or modular design.',
    'Mass customization tries to have both volume (standard modules) and variety.',
  ]);
}

export const figures = [
  { name: '01-volume-variety-grid', after: '## Two questions that place every method', svg: grid(),
    alt: 'Grid of operations methods by volume and variety. High volume with low variety is mass or flow production; high volume with high variety is mass customization. Medium volume is batch production. Low volume with high variety is job production; low volume with low variety is small batches of a standard item.',
    caption: 'Volume and variety place each operations method.' },
];
