// Figures for OCR A Level Business H431, Economies and diseconomies of scale: Brackwell Biscuits average cost.
import { C, t, rect, line, axes, fin, same } from './_ocr-bus-w4-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-economies-and-diseconomies-of-scale';

function bars() {
  const fixed = 150000;
  const pts = [
    { q: 300000, v: 0.5, extra: 0, sub: 'variable cost £0.50', label: '£1.00', site: 1 },
    { q: 600000, v: 0.46, extra: 0, sub: 'variable cost £0.46', label: '£0.71', site: 1 },
    { q: 1200000, v: 0.46, extra: 0, sub: 'variable cost £0.46', label: '£0.585', site: 1 },
    { q: 1800000, v: 0.5, extra: 90000, sub: 'second site;|variable cost £0.50', label: '£0.633', site: 2 },
  ];
  pts.forEach((p) => { p.tc = fixed + p.extra + p.v * p.q; p.ac = p.tc / p.q; });
  same(pts[0].tc, 300000, 'tc1'); same(pts[1].tc, 426000, 'tc2'); same(pts[2].tc, 702000, 'tc3'); same(pts[3].tc, 1140000, 'tc4');
  same(+pts[0].ac.toFixed(2), 1.0, 'ac1'); same(+pts[1].ac.toFixed(2), 0.71, 'ac2'); same(+pts[2].ac.toFixed(3), 0.585, 'ac3'); same(+pts[3].ac.toFixed(3), 0.633, 'ac4');
  same(+(1 - 0.71).toFixed(2), 0.29, 'fall');
  const o = [];
  const x0 = 110, y0 = 470, H = 330, per = 275; // pixels per £1
  o.push(axes(x0, y0, 740, H, '', 'Average cost per pack'));
  o.push(t(x0 + 370, y0 + 104, 'Annual output (packs)', { size: 18, weight: 700, anchor: 'middle' }));
  // key
  o.push(rect(560, 100, 22, 18, C.tealDark, C.tealDark, 1, 3) + t(590, 115, 'One site', { size: 15 }));
  o.push(rect(700, 100, 22, 18, C.rust, C.rust, 1, 3) + t(730, 115, 'With a second site', { size: 15 }));
  pts.forEach((p, i) => {
    const bx = 160 + i * 175, bw = 120, bh = p.ac * per;
    const col = p.site === 2 ? C.rust : C.tealDark;
    o.push(rect(bx, y0 - bh, bw, bh, col, col, 1, 4));
    o.push(t(bx + bw / 2, y0 - bh - 10, p.label, { size: 19, weight: 700, anchor: 'middle' }));
    o.push(t(bx + bw / 2, y0 + 26, p.q.toLocaleString('en-GB'), { size: 17, weight: 700, anchor: 'middle' }));
    p.sub.split('|').forEach((l, k) => o.push(t(bx + bw / 2, y0 + 48 + k * 19, l, { size: 14, anchor: 'middle' })));
  });
  return fin('Brackwell Biscuits: average cost per pack', [o.join('')], 612, [
    'Fixed costs £150,000. Average cost = total cost ÷ output.',
    'From 300,000 to 600,000 packs the average cost falls by £0.29, 29% of £1.00.',
    'A second site adds £90,000 to fixed costs.',
    'At 1,800,000 packs average cost is £0.633, above £0.585 at 1,200,000.',
  ]);
}

export const figures = [
  { name: '01-avg-cost-bars', after: '## Worked example 2: diseconomies', svg: bars(),
    alt: 'Bar chart of Brackwell Biscuits average cost per pack. At 300,000 packs average cost is 1 pound; at 600,000 packs it is 0.71 pounds; at 1,200,000 packs it is 0.585 pounds. With a second site at 1,800,000 packs it rises to 0.633 pounds, above the cost at 1,200,000 packs.',
    caption: 'Brackwell Biscuits: average cost per pack falls as output grows, then rises when a second site is added.' },
];
