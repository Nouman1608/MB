import { fig, stepsCol } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-computers-in-the-retail-industry';
const steps = [
  ['Barcode scanned', ''],
  ['Number sent to the store computer', 'Stock file searched'],
  ['Price and description returned', 'Shown and printed on the receipt'],
  ['Number in stock reduced', ''],
  ['Stock compared with the reorder level', ''],
  ['At or below the reorder level and no order flagged', 'Order sent automatically; flag set'],
  ['Delivery scanned in', 'Stock increased; flag reset'],
];
export const figures = [fig({
  name: '01-pos-reorder-chain', after: '### What happens when an item is scanned',
  title: 'POS: from scan to reorder',
  alt: 'Seven numbered steps: barcode scanned; number sent to the store computer and stock file searched; price and description returned and shown and printed on the receipt; number in stock reduced; stock compared with the reorder level; if at or below the reorder level and no order flagged, an order is sent automatically and the flag set; delivery scanned in, stock increased and flag reset. A bracket marks steps 4 to 6 as automatic stock updating and reordering.',
  caption: 'The POS scan-to-reorder chain. Steps 4 to 6 update stock and reorder automatically.',
}, () => stepsCol(steps, { hl: [3, 4, 5], hlFrom: 3, hlTo: 5, hlLabel: 'Stock updated and reordered automatically', h: 54, gap: 20 }))];
