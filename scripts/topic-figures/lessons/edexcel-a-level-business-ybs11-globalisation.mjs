// Figure for Edexcel A-level Business YBS11, Globalisation: effect of a 20% tariff (worked example 2).
import { C, svg, t } from '../style.mjs';
import { line, dash, rect, note } from '../shapes.mjs';

export const slug = 'edexcel-a-level-business-ybs11-globalisation';
const W = 900;

function tariff() {
  const o = [];
  const base = 460, k = 1.3;
  o.push(line(60, base, 850, base, C.ink, 3));
  const y230 = base - 230 * k;
  o.push(dash(70, y230, 840, y230, C.blue, 2.5));
  // local machine
  o.push(rect(130, y230, 150, 230 * k, '#dfe9f6', C.blue, 3, 4));
  o.push(t(205, y230 - 12, '$230', { size: 24, weight: 700, anchor: 'middle' }));
  o.push(t(205, base + 28, 'Local machine', { size: 17, weight: 700, anchor: 'middle' }));
  // import before tariff
  o.push(rect(380, base - 200 * k, 150, 200 * k, C.tealLight, C.tealDark, 3, 4));
  o.push(t(455, base - 200 * k - 12, '$200', { size: 24, weight: 700, anchor: 'middle' }));
  o.push(t(455, base + 28, 'Import before tariff', { size: 17, weight: 700, anchor: 'middle' }));
  // import after tariff
  o.push(rect(630, base - 200 * k, 150, 200 * k, C.tealLight, C.tealDark, 3, 0));
  o.push(rect(630, base - 240 * k, 150, 40 * k, '#f3d9c8', C.rust, 3, 0));
  o.push(t(705, base - 240 * k - 12, '$240', { size: 24, weight: 700, anchor: 'middle' }));
  o.push(t(705, base - 200 * k + 30, '$200', { size: 18, anchor: 'middle' }));
  o.push(t(705, base - 220 * k + 7, '+ $40 tariff', { size: 16, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(705, base + 28, 'Import after 20% tariff', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(790, y230 - 8, 'local $230', { size: 15, weight: 700, fill: C.blue }));
  const n = note(60, 530, 780, [
    'Washing machines: a 20% tariff on a $200 import adds $40.',
    ['Before the tariff the import was $30 cheaper; after it, the local machine is $10 cheaper.', { fill: C.tealDark }],
    ['If 50,000 machines are still imported, the government raises 50,000 x $40 = $2,000,000.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 530 + n.height + 40, 'How a tariff changes the price of an import', o.join('\n'));
}

export const figures = [
  { name: '01-tariff-washing-machines', after: '## Protectionism', svg: tariff(),
    alt: 'Bar chart of washing machine prices. The local machine costs 230 dollars. The import costs 200 dollars before the tariff. A 20 percent tariff adds 40 dollars, so the import costs 240 dollars, 10 dollars more than the local machine.',
    caption: 'A 20% tariff lifts the import from $200 to $240, above the local machine at $230.' },
];
