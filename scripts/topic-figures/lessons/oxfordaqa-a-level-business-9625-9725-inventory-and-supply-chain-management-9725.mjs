import { C, svg } from '../style.mjs';
import { note } from '../shapes.mjs';
import { tx, line, harrow, varrow } from './_o-level-commerce-rg-helpers.mjs';

export const slug = 'oxfordaqa-a-level-business-9625-9725-inventory-and-supply-chain-management-9725';
export const figures = [];

{
  const x0 = 110, y0 = 430;
  const MAX = 170, ROL = 290, BUF = 370;
  let b = '';
  b += `<line x1="${x0}" y1="${y0}" x2="${x0 + 600}" y2="${y0}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
  b += `<line x1="${x0}" y1="${y0}" x2="${x0}" y2="130" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
  b += tx(x0 + 600, 470, 'Time', { size: 18, weight: 700, anchor: 'end' });
  b += tx(x0 - 14, 116, 'Inventory level', { size: 18, weight: 700 });
  // level guides
  [[MAX, 'Maximum level', C.ink], [ROL, 'Re-order level', C.olive], [BUF, 'Buffer stock', C.rust]].forEach(([y, l, col]) => {
    b += line(x0, y, 700, y, { color: col, w: 2, dash: '8 6' });
    b += tx(708, y + 6, l, { size: 17, weight: 700, fill: col });
  });
  // sawtooth
  b += `<polyline points="110,${MAX} 360,${BUF} 360,${MAX} 610,${BUF} 610,${MAX} 700,242" fill="none" stroke="${C.tealDark}" stroke-width="4.5" stroke-linejoin="round"/>`;
  // order placed
  b += line(260, ROL, 260, y0, { w: 2, dash: '6 6' });
  b += line(360, BUF, 360, y0, { w: 2, dash: '6 6' });
  b += `<circle cx="260" cy="${ROL}" r="9" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`;
  b += `<circle cx="360" cy="${BUF}" r="9" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`;
  b += tx(250, ROL + 26, 'Order placed', { size: 16, weight: 700, anchor: 'end' });
  b += tx(374, BUF + 26, 'Delivery arrives', { size: 16, weight: 700 });
  // lead time
  b += harrow(310, 264, 412, { w: 3, marker: 'ahO', color: C.olive });
  b += harrow(310, 356, 412, { w: 3, marker: 'ahO', color: C.olive });
  b += tx(310, 456, 'Lead time', { size: 17, weight: 700, anchor: 'middle', fill: C.olive });
  // re-order quantity
  b += varrow(374, BUF - 4, MAX + 28, { w: 3, marker: 'ahO', color: C.olive });
  b += tx(386, 322, 'Re-order', { size: 16, weight: 700, fill: C.olive });
  b += tx(386, 342, 'quantity', { size: 16, weight: 700, fill: C.olive });
  const n = note(30, 492, 840, [
    'Re-order level = buffer stock + (usage per period × lead time)',
    'Re-order quantity = maximum level − buffer stock (deliveries arrive at the buffer)',
  ], { head: false });
  b += n.svg;
  figures.push({
    name: '01-inventory-chart',
    svg: svg(900, 492 + n.height + 28, 'An inventory control chart', b),
    alt: 'An inventory control chart with time on the horizontal axis and inventory level on the vertical axis. Inventory falls steadily from the maximum level. An order is placed at the re-order level. Inventory keeps falling during the lead time and reaches the buffer stock level just as the delivery arrives, lifting inventory back to the maximum. The re-order quantity is the rise from buffer stock to maximum level.',
    caption: 'On an inventory control chart, lead time is read across, and levels and quantities are read up.',
    after: '## Reading an inventory control chart',
  });
}
