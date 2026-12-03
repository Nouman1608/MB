import { C, svg, tx, rect, card, takeaway, takeH, mk, arrow, para, paraN } from '../oxfordaqa-igcse-business-helpers.mjs';
export const slug = 'oxfordaqa-igcse-business-9225-market-segmentation';
export const figures = [];
const add = mk(figures);

// 01 Matching marketing methods to segments
{
  const rows = [
    ['Young adults', 'Social media, influencers, mobile offers, student discounts'],
    ['Families', 'Family offers, shared packs, TV and online adverts'],
    ['Older customers', 'Local newspapers, direct mail, in-store advice'],
    ['High income', 'Premium packaging, exclusive events, quality service'],
    ['Low income', 'Low prices, discounts, loyalty points'],
    ['Local area', 'Local radio, posters, regional offers'],
  ];
  let b = tx(30, 110, 'Segment', { size: 18, weight: 700, fill: C.muted }) + tx(430, 110, 'Suitable marketing methods', { size: 18, weight: 700, fill: C.muted });
  rows.forEach(([seg, meth], i) => {
    const y = 124 + i * 74;
    b += rect(30, y, 330, 62, C.teal, C.tealDark, 31, 2.5) + tx(195, y + 39, seg, { size: 21, weight: 700, anchor: 'middle' });
    b += arrow(366, y + 31, 420, y + 31, { w: 3 });
    b += rect(428, y, 442, 62, C.panel, C.panelEdge, 12, 2.5);
    const n = paraN(meth, 410, 17);
    b += para(446, y + (n > 1 ? 27 : 38), meth, 410, { size: 17 });
  });
  const ty = 124 + 6 * 74 + 10, tk = 'A segment is a group of customers with similar needs.';
  b += takeaway(ty, 'Segmentation affects all four Ps: product, price, promotion and place.', tk);
  add('01-segments-and-methods',
    svg(900, ty + takeH(tk) + 26, 'Matching marketing methods to segments', b),
    'Six customer segments and the marketing methods that suit them. Young adults: social media, influencers, mobile offers and student discounts. Families: family offers, shared packs, TV and online adverts. Older customers: local newspapers, direct mail and in-store advice. High income: premium packaging, exclusive events and quality service. Low income: low prices, discounts and loyalty points. Local area: local radio, posters and regional offers.',
    'Choose the marketing method that suits the segment, and say why it suits them.',
    '## Choosing marketing methods for a segment');
}
