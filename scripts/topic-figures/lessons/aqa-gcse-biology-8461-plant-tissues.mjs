// AQA GCSE Biology 4.2.3.1: leaf layers top to bottom with structure and function (notes table).
import { C, svg, t } from '../style.mjs';
import { card } from '../aqa-gcse-biology-helpers.mjs';
export const slug = 'aqa-gcse-biology-8461-plant-tissues';
function build() {
  const W = 1000;
  const rows = [
    ['Upper epidermis', 'Thin, transparent; waxy covering', 'Light reaches the palisade cells; less water is lost', '#e3eedc'],
    ['Palisade mesophyll', 'Tall, packed cells with many chloroplasts', 'Absorbs lots of light for photosynthesis', '#c7dfb8'],
    ['Spongy mesophyll', 'Loose cells with air spaces (vein: xylem and phloem)', 'Carbon dioxide and oxygen diffuse through the leaf; large surface area for gas exchange', '#dbe8c4'],
    ['Lower epidermis', 'Contains stomata and guard cells', 'Controls gas exchange and water loss', '#e3eedc'],
  ];
  const lw = 380, rw = 450, x0 = 60, gx = 40;
  let y = 160, o = '';
  o += t(x0 + lw / 2, 146, 'Leaf layer, top to bottom', { size: 18, weight: 700, anchor: 'middle', fill: C.muted });
  o += t(x0 + lw + gx + rw / 2, 146, 'So... (function)', { size: 18, weight: 700, anchor: 'middle', fill: C.muted });
  rows.forEach(([a, b, c, f]) => {
    const h = Math.max(card(0, 0, lw, { head: a, body: b, size: 18 }).h, card(0, 0, rw, { body: c, size: 18 }).h, 86);
    o += card(x0, y, lw, { head: a, body: b, fill: f, edge: C.tealDark, size: 18, h }).svg;
    o += `<line x1="${x0 + lw + 4}" y1="${y + h / 2}" x2="${x0 + lw + gx - 4}" y2="${y + h / 2}" stroke="${C.ink}" stroke-width="3.5" marker-end="url(#ah)"/>`;
    o += card(x0 + lw + gx, y, rw, { body: c, size: 18, h }).svg;
    y += h;
  });
  o += `<line x1="30" y1="170" x2="30" y2="${y - 10}" stroke="${C.muted}" stroke-width="3" marker-end="url(#ah)"/>`;
  return svg(W, y + 30, 'Layers of a leaf', o, 'Structure leads to function in each tissue');
}
export const figures = [{
  name: '01-leaf-layers', after: '## The leaf as an organ', svg: build(),
  alt: 'Four stacked leaf layers from top to bottom, each with an arrow to its function. Upper epidermis is thin and transparent with a waxy covering, so light reaches the palisade cells and less water is lost. Palisade mesophyll has tall packed cells with many chloroplasts, so it absorbs lots of light for photosynthesis. Spongy mesophyll has loose cells with air spaces, and the vein contains xylem and phloem, so carbon dioxide and oxygen diffuse through the leaf and there is a large surface area for gas exchange. Lower epidermis contains stomata and guard cells, which control gas exchange and water loss.',
  caption: 'A leaf from top to bottom: each layer has a structure that suits its function.',
}];
