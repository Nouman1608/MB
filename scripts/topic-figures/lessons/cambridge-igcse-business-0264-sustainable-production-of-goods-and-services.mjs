// Cambridge IGCSE Business 0264, 6.3 Sustainable production: the six methods (meanings from the notes; reuse/recycling distinction as in lesson and notes).
import { C } from '../style.mjs';
import { gridCards, finish } from './_cambridge-igcse-commerce-helpers.mjs';

export const slug = 'cambridge-igcse-business-0264-sustainable-production-of-goods-and-services';
function fig() {
  const o = [];
  const y = gridCards(o, [
    { head: 'Renewable energy', bullets: false, lines: ['Power from sources naturally replaced, such as sun and wind'] },
    { head: 'Fewer resources, less waste', bullets: false, lines: ['Same output with less material, energy or water'] },
    { head: 'Reusing', bullets: false, lines: ['Using an item again as it is'] },
    { head: 'Recycling', bullets: false, lines: ['Turning waste into material for new products'] },
    { head: 'Friendly products', bullets: false, lines: ['Do less harm in making, use or disposal'] },
    { head: 'Friendly packaging', bullets: false, lines: ['Less packaging, or recyclable, compostable or recycled'] },
  ], { y0: 110, cols: 2, size: 17 });
  return finish(o, y, 'Six ways to produce more sustainably', ['Memory hook: energy, less, reuse, recycle, product, packaging.', ['Reusing keeps the item whole; recycling breaks it down to make something new.', { fill: C.tealDark }]]);
}
export const figures = [
  { name: '01-six-methods', after: '## The six methods applied to goods and to services', svg: fig(),
    alt: 'Six cards for sustainable production methods. Renewable energy: power from sources naturally replaced, such as sun and wind. Fewer resources and less waste: the same output with less material, energy or water. Reusing: using an item again as it is. Recycling: turning waste into material for new products. Environmentally friendly products: do less harm in making, use or disposal. Environmentally friendly packaging: less packaging, or recyclable, compostable or recycled.',
    caption: 'The six sustainable production methods named in the syllabus.' },
];
