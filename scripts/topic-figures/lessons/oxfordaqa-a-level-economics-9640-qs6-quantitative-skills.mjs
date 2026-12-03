// QS6: AC = AFC + AVC for the print shop table (lesson worked example 1).
import { C, svg, t } from '../style.mjs';
import { rect, line, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-a-level-economics-9640-qs6-quantitative-skills';
const W = 900;

function costs() {
  const o = [];
  const rows = [[100, 6.0, 9.0, 15.0], [150, 4.0, 9.2, 13.2], [200, 3.0, 10.0, 13.0], [250, 2.4, 11.2, 13.6]];
  const x0 = 190, sc = 34; // per cu
  o.push(t(60, 112, 'Print shop: fixed costs 600 a week; cost per order (average cost = AFC + AVC)', { size: 18, weight: 700 }));
  rows.forEach(([q, afc, avc, ac], i) => {
    const y = 150 + i * 80;
    o.push(t(60, y + 36, `${q} orders`, { size: 20, weight: 700 }));
    o.push(rect(x0, y, avc * sc, 52, C.cream, C.olive, 3));
    o.push(t(x0 + (avc * sc) / 2, y + 33, `AVC ${avc.toFixed(2)}`, { size: 17, weight: 700, anchor: 'middle', fill: C.olive }));
    o.push(rect(x0 + avc * sc, y, afc * sc, 52, '#dfe9f6', C.blue, 3));
    o.push(t(x0 + avc * sc + (afc * sc) / 2, y + 33, `AFC ${afc.toFixed(2)}`, { size: 16, weight: 700, anchor: 'middle', fill: C.blue }));
    const best = q === 200;
    o.push(t(x0 + ac * sc + 14, y + 34, `AC = ${ac.toFixed(2)}${best ? '  (lowest)' : ''}`, { size: 19, weight: 700, fill: best ? C.tealDark : C.ink }));
  });
  const n = note(60, 480, 780, [
    'Fixed cost never changes in the short run, so AFC falls as output rises:',
    '600 / 100 = 6.00 at 100 orders and 600 / 200 = 3.00 at 200 orders.',
    'Check any row with AC = AFC + AVC: at 150 orders, 4.00 + 9.20 = 13.20.',
    ['Average cost is lowest in this table at 200 orders.', { fill: C.tealDark }],
  ], { head: false });
  o.push(n.svg);
  return svg(W, 480 + n.height + 40, 'Average cost is AFC plus AVC', o.join('\n'));
}

export const figures = [
  { name: '01-ac-afc-avc', after: '## Worked example 1: completing a cost table', svg: costs(),
    alt: 'Stacked bars for a print shop with fixed costs of 600 a week. At 100 orders AVC 9.00 plus AFC 6.00 gives AC 15.00; at 150 orders 9.20 plus 4.00 gives 13.20; at 200 orders 10.00 plus 3.00 gives 13.00, the lowest; at 250 orders 11.20 plus 2.40 gives 13.60.',
    caption: 'Each bar splits average cost into AVC and AFC; AFC shrinks as output rises.' },
];
