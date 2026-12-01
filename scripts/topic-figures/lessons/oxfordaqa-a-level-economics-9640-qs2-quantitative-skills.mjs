// QS2: combined changes in price and quantity (revenue multiplier 1.10 x 0.85).
import { C, svg, t } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-a-level-economics-9640-qs2-quantitative-skills';
const W = 900;

function revenue() {
  const o = [];
  const box = (x, y, w, h, big, small, fill, edge) => {
    o.push(rect(x, y, w, h, fill, edge, 3.5, 16));
    o.push(t(x + w / 2, y + 52, big, { size: 34, weight: 700, anchor: 'middle', fill: edge }));
    o.push(t(x + w / 2, y + 86, small, { size: 18, anchor: 'middle' }));
  };
  box(50, 110, 220, 120, '+10%', 'price: × 1.10', C.cream, C.olive);
  box(340, 110, 220, 120, '−15%', 'quantity: × 0.85', '#dfe9f6', C.blue);
  box(630, 110, 220, 120, '× 0.935', 'revenue multiplier', C.tealLight, C.tealDark);
  o.push(t(305, 182, '×', { size: 40, weight: 700, anchor: 'middle' }));
  o.push(t(595, 182, '=', { size: 40, weight: 700, anchor: 'middle' }));
  o.push(t(450, 270, '1.10 × 0.85 = 0.935, so revenue falls by 1 − 0.935 = 6.5%', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const n = note(50, 305, 800, [
    'Multiply the multipliers; do not add the percentages.',
    ['Adding +10% and −15% would give −5%, which is wrong: the right answer is −6.5%.', { fill: C.rust }],
  ]);
  o.push(n.svg);
  return svg(W, 305 + n.height + 40, 'Combining a price change and a quantity change', o.join('\n'));
}

export const figures = [
  { name: '01-price-quantity-multiplier', after: '## 5. Combined changes in price and quantity', svg: revenue(),
    alt: 'Three boxes: price up 10 per cent is a multiplier of 1.10; quantity down 15 per cent is a multiplier of 0.85; multiplying them gives a revenue multiplier of 0.935, so revenue falls by 6.5 per cent. A note says adding the percentages to get minus 5 per cent is wrong.',
    caption: 'Multiply the multipliers: 1.10 × 0.85 = 0.935, a 6.5% fall in revenue.' },
];
