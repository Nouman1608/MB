import { C, svg, tx, rect, card, takeaway, takeH, mk, line } from '../oxfordaqa-igcse-business-helpers.mjs';
import { axes, dash } from '../shapes.mjs';
export const slug = 'oxfordaqa-igcse-business-9225-marketing-mix-price-product-promotion-place-4ps';
export const figures = [];
const add = mk(figures);

// 01 Product life cycle
{
  const x0 = 70, y0 = 400;
  let b = axes(x0, y0, 790, 300, '', 'Sales') + tx(x0 + 395, y0 + 34, 'Time', { size: 18, weight: 700, anchor: 'middle' });
  const bounds = [70, 250, 440, 640, 850];
  const fills = ['#e9eeee', C.tealLight, C.cream, '#f6e6da'];
  const names = ['Introduction', 'Growth', 'Maturity', 'Decline'];
  const sales = ['Sales low', 'Sales rising quickly', 'Sales at their highest, levelling off', 'Sales falling'];
  for (let i = 0; i < 4; i++) {
    b += `<rect x="${bounds[i]}" y="115" width="${bounds[i + 1] - bounds[i]}" height="${y0 - 115 - 1}" fill="${fills[i]}" opacity="0.8"/>`;
    b += tx((bounds[i] + bounds[i + 1]) / 2, 140, names[i], { size: 20, weight: 700, anchor: 'middle' });
    if (i) b += dash(bounds[i], 115, bounds[i], y0, C.muted, 2);
  }
  b += `<path d="M ${x0} ${y0 - 18} C 150 ${y0 - 24}, 200 ${y0 - 40}, 250 ${y0 - 70} C 310 ${y0 - 120}, 360 ${y0 - 200}, 440 ${y0 - 215} C 520 ${y0 - 228}, 560 ${y0 - 225}, 640 ${y0 - 190} C 720 ${y0 - 150}, 780 ${y0 - 80}, 850 ${y0 - 40}" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`;
  const cardsY = 468, w = 200;
  const acts = [
    ['Introduction', 'Heavy promotion; limited distribution'],
    ['Growth', 'Build the brand; widen distribution'],
    ['Maturity', 'Defend share; use an extension strategy'],
    ['Decline', 'Cut costs, withdraw or extend'],
  ];
  acts.forEach(([h, a], i) => { b += card(30 + i * 213, cardsY, w, 136, h, a, { ts: 19, bs: 16, top: 36, fill: fills[i], edge: C.panelEdge }); });
  const ty = cardsY + 136 + 22, tk = 'Extension strategies (new flavours, packaging, markets or uses) are for maturity or decline, not launch.';
  b += takeaway(ty, 'Sales change over the life of a product, so the best actions change too.', tk);
  add('01-product-life-cycle',
    svg(900, ty + takeH(tk) + 26, 'The product life cycle', b),
    'A sales curve over time in four stages. Introduction: low sales, with heavy promotion and limited distribution. Growth: sales rising quickly, build the brand and widen distribution. Maturity: sales highest and levelling off, defend share and use an extension strategy. Decline: sales falling, cut costs, withdraw or extend.',
    'The right marketing action depends on the stage of the product life cycle.',
    '### The product life cycle');
}
