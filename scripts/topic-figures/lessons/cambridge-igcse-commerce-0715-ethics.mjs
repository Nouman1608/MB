// Figure for Cambridge IGCSE Commerce 0715, Ethics (6.2): typical features of fair trade.
import { C, gridCards, finish } from './_cambridge-igcse-commerce-helpers.mjs';
export const slug = 'cambridge-igcse-commerce-0715-ethics';
function fair() {
  const o = [];
  const y = gridCards(o, [
    { head: 'Guaranteed minimum price', lines: ['Covers the producer’s costs, even if the market price falls'] },
    { head: 'Premium', lines: ['Extra money for community projects such as schools and clean water'] },
    { head: 'Safe conditions', lines: ['No child or forced labour'] },
    { head: 'Long-term relationships', lines: ['Producers can plan ahead'] },
    { head: 'Environmental care', lines: ['Support for greener farming'] },
    { head: 'Fair trade means', pal: [C.cream, C.olive], lines: ['Producers, often in poorer countries, are paid a fair price and work in decent conditions'] },
  ], { cols: 2, bullets: false });
  return finish(o, y, 'Five typical features of fair trade', ['Fair trade pays a fair price and gives decent working conditions.', ['For a business: it attracts ethical customers, but purchase and certification costs are higher.', { fill: C.tealDark }]]);
}
export const figures = [
  { name: '01-fair-trade-features', after: '## What is the role of fair trade in commerce?', svg: fair(),
    alt: 'Cards listing five typical features of fair trade: a guaranteed minimum price that covers the producer’s costs even if the market price falls; a premium for community projects such as schools and clean water; safe conditions with no child or forced labour; long-term relationships so producers can plan ahead; and environmental care. A sixth card defines fair trade as producers, often in poorer countries, being paid a fair price and working in decent conditions.',
    caption: 'Fair trade combines a fair price with safe conditions and long-term support.' },
];
