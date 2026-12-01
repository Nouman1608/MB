// Figure for Cambridge IGCSE Commerce 0715, Sustainability (6.1): actions matched to supply chain stages.
import { C, tableRows, finish } from './_cambridge-igcse-commerce-helpers.mjs';
export const slug = 'cambridge-igcse-commerce-0715-sustainability';
function stages() {
  const o = [];
  const y = tableRows(o, ['Stage of the supply chain', 'Actions that fit'], [300, 500], [
    ['Sourcing and production', 'Sustainable materials; water stewardship; waste reduction'],
    ['Storage and transport', 'Sustainable logistics'],
    ['Packing and selling', 'Reduced packaging; eco-friendly products'],
    ['After sale', 'Fewer returns; digital resale; free repairs; recycling'],
  ], { x0: 50, size: 19 });
  return finish(o, y, 'Match the sustainable action to the stage', ['Name the stage first, then choose the action that fits it.', ['Costs often come first and benefits later, so remember the timing.', { fill: C.tealDark }]]);
}
export const figures = [
  { name: '01-actions-by-stage', after: '## What actions improve sustainability? (6.1.2)', svg: stages(),
    alt: 'Table matching stages of the supply chain to sustainable actions. Sourcing and production: sustainable materials, water stewardship and waste reduction. Storage and transport: sustainable logistics. Packing and selling: reduced packaging and eco-friendly products. After sale: fewer returns, digital resale, free repairs and recycling.',
    caption: 'Each sustainable action fits a stage of the supply chain.' },
];
