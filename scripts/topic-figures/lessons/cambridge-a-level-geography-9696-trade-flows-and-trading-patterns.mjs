// Figure for Cambridge A Level Geography 9696, 13.1 Trade flows and trading patterns: the measures of trade.
import { C, svg, tx, rect, line } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-trade-flows-and-trading-patterns';
const W = 900;

function measures() {
  const o = [];
  const row = (y, h, name, formula, edge, fill) => {
    o.push(rect(30, y, 840, h, fill, edge, 2.5, 12));
    o.push(tx(54, y + 34, name, { size: 21, weight: 700, fill: edge }));
    o.push(tx(54, y + 66, formula, { size: 18 }));
  };
  row(100, 170, 'Balance of trade', 'Balance = value of exports − value of imports', C.blue, '#dfe9f6');
  o.push(rect(54, 180, 380, 50, '#f3d9c8', C.rust, 2.5, 0), rect(434, 180, 380, 50, C.tealLight, C.tealDark, 2.5, 0));
  o.push(tx(244, 212, 'Negative: trade deficit', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(tx(624, 212, 'Positive: trade surplus', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(line(434, 172, 434, 238, C.ink, 4));
  o.push(tx(434, 256, '0', { size: 16, weight: 700, anchor: 'middle' }));
  row(290, 175, 'Terms of trade index', 'Index = (export price index ÷ import price index) × 100', C.olive, C.cream);
  o.push(rect(54, 372, 380, 50, '#f3d9c8', C.rust, 2.5, 0), rect(434, 372, 380, 50, C.tealLight, C.tealDark, 2.5, 0));
  o.push(tx(244, 404, 'Below 100: exports buy fewer imports', { size: 16, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(tx(624, 404, 'Above 100: exports buy more imports', { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(line(434, 364, 434, 430, C.ink, 4));
  o.push(tx(434, 452, '100', { size: 16, weight: 700, anchor: 'middle' }));
  row(485, 110, 'Export concentration', 'Share of export earnings from the largest product', C.rust, '#f3d9c8');
  o.push(tx(54, 575, 'A high share means high risk when that product’s price falls.', { size: 16, fill: C.ink, weight: 700 }));
  return svg(W, 620, 'Measuring trade', o.join('\n'));
}

export const figures = [
  { name: '01-trade-measures', after: '## Measuring trade', svg: measures(),
    alt: 'Three measures of trade. Balance of trade is exports minus imports: positive is a surplus and negative is a deficit. The terms of trade index is the export price index divided by the import price index times 100: below 100 exports buy fewer imports, above 100 they buy more. Export concentration is the share of export earnings from the largest product; a high share means high risk when its price falls.',
    caption: 'Balance of trade, terms of trade and export concentration.' },
];
