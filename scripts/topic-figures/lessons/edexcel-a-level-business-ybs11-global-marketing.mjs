// Figure for Edexcel A-level Business YBS11, Global marketing: building the overseas price (worked example 2).
import { C, svg, t } from '../style.mjs';
import { line, dash, rect, note } from '../shapes.mjs';

export const slug = 'edexcel-a-level-business-ybs11-global-marketing';
const W = 900;

function price() {
  const o = [];
  const base = 460, k = 6.5;
  o.push(line(60, base, 850, base, C.ink, 3));
  const bars = [
    ['Ex-factory', '', 20.0, C.cream, C.olive],
    ['+ shipping', '(CIF value)', 22.0, C.cream, C.olive],
    ['+ 10% tariff', '(landed cost)', 24.2, C.tealLight, C.tealDark],
    ['+ distributor', '30% margin', 31.46, C.tealLight, C.tealDark],
    ['+ retailer', '40% margin', 44.04, '#f3d9c8', C.rust],
  ];
  bars.forEach(([a, b, v, fill, edge], i) => {
    const x = 100 + i * 150, h = v * k;
    o.push(rect(x, base - h, 110, h, fill, edge, 3, 4));
    o.push(t(x + 55, base - h - 12, `$${v.toFixed(2)}`, { size: 22, weight: 700, anchor: 'middle' }));
    o.push(t(x + 55, base + 28, a, { size: 17, weight: 700, anchor: 'middle' }));
    if (b) o.push(t(x + 55, base + 50, b, { size: 15, anchor: 'middle', fill: C.muted }));
  });
  const ly = base - 38 * k;
  o.push(dash(70, ly, 840, ly, C.blue, 2.5));
  o.push(t(70, ly - 10, 'Local rival: $38.00', { size: 17, weight: 700, fill: C.blue }));
  const n = note(60, 560, 780, [
    'A product leaving the factory at $20 reaches the shelf at $44.04.',
    ['That is $6.04 (16%) dearer than a similar local product at $38.', { fill: C.rust }],
    ['Price in a global market is not just the home price in another currency.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 560 + n.height + 40, 'Building the overseas price of an imported product', o.join('\n'));
}

export const figures = [
  { name: '01-overseas-price-build-up', after: '## Adapting the marketing mix (4Ps)', svg: price(),
    alt: 'Bar chart of how an overseas price builds up. Ex-factory price 20.00 dollars; plus shipping, 22.00 dollars; plus a 10 percent tariff, landed cost 24.20 dollars; plus a 30 percent distributor margin, 31.46 dollars; plus a 40 percent retailer margin, 44.04 dollars. A dashed line marks the local rival price of 38.00 dollars, so the import is 6.04 dollars dearer.',
    caption: 'Shipping, a tariff and two margins lift a $20 product to $44.04, above the local rival at $38.' },
];
