import { C, svg, tx, rect, card, takeaway, takeH, mk, para, lines, wrap, LH } from '../oxfordaqa-igcse-business-helpers.mjs';
export const slug = 'oxfordaqa-igcse-business-9225-production-processes';
export const figures = [];
const add = mk(figures);

// 01 Four production methods compared
{
  const cols = [
    ['Job', 'One', 'Unique', 'Highest', 'Wedding dress', '#f6e6da', C.rust],
    ['Batch', 'Groups', 'Several similar products', 'Medium', 'Bakery', C.cream, C.olive],
    ['Flow', 'Very large', 'Standard', 'Lowest', 'Soft drinks', C.tealLight, C.tealDark],
    ['Cell', 'Medium', 'Moderate', 'Medium', 'Computer assembly', C.cream, C.olive],
  ];
  const rowsL = ['Quantity', 'Variety', 'Cost per item', 'Example'];
  let b = '';
  cols.forEach(([h, ...rest], i) => {
    const fill = rest[4], edge = rest[5];
    const x = 30 + i * 213, w = 200;
    b += rect(x, 110, w, 430, C.panel, C.panelEdge) + rect(x, 110, w, 60, fill, edge, 12, 2.5) + tx(x + w / 2, 150, h + ' production', { size: 19, weight: 700, anchor: 'middle' });
    rowsL.forEach((lab, r) => {
      const y = 200 + r * 85;
      b += tx(x + 18, y, lab, { size: 15, weight: 700, fill: C.muted });
      b += lines(x + 18, y + 26, wrap(rest[r], w - 36, 19, r === 2), { size: 19, weight: r === 2 ? 700 : 400, fill: r === 2 ? edge : C.ink });
    });
  });
  const ty = 560, tk = 'Batch stops and changes; flow is continuous. Job production is rarely cheap per item.';
  b += takeaway(ty, 'Link the method to the product, the volume and the customers.', tk);
  add('01-four-production-methods',
    svg(900, ty + takeH(tk) + 26, 'Four production methods compared', b),
    'Four columns. Job production: one item, unique, highest cost per item, for example a wedding dress. Batch production: groups, several similar products, medium cost, for example a bakery. Flow production: very large quantities, standard product, lowest cost, for example soft drinks. Cell production: medium quantity, moderate variety, medium cost, for example computer assembly.',
    'Choose the production method that fits the quantity and variety the customers want.',
    '## Choosing a production method');
}
