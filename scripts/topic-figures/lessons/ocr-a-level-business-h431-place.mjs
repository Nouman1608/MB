// Figures for OCR A Level Business H431, Place: what the producer earns in each channel (Hollis Housewares).
import { C, svg, t, arrow, pill, rect, line, fin } from './_ocr-bus-1-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-place';

function channels() {
  const o = [];
  o.push(t(50, 104, 'Hollis Housewares: a pan costs £12 to make and sells for £30', { size: 19, weight: 700, fill: C.tealDark }));
  o.push(t(50, 140, 'Channel', { size: 16, weight: 700, fill: C.muted }));
  o.push(t(590, 140, 'Producer earns per pan', { size: 16, weight: 700, fill: C.muted }));
  const rows = [
    { name: 'Direct', route: ['Producer', 'Consumer'], per: '£12', vol: '5,000 pans', tot: '£60,000 − £25,000 website costs = £35,000' },
    { name: 'Retailer', route: ['Producer', 'Retailer', 'Consumer'], per: '£6', vol: '20,000 pans', tot: '20,000 × £6 = £120,000' },
    { name: 'Wholesaler', route: ['Producer', 'Wholesaler', 'Retailer', 'Consumer'], per: '£3', vol: '50,000 pans', tot: '50,000 × £3 = £150,000' },
  ];
  rows.forEach((r, i) => {
    const y = 156 + i * 128;
    o.push(rect(40, y, 820, 116, '#ffffff', C.panelEdge, 2.5, 14));
    o.push(t(60, y + 28, r.name, { size: 19, weight: 700, fill: C.tealDark }));
    const n = r.route.length, w = 104, g = 22;
    r.route.forEach((s, k) => {
      const cx = 60 + w / 2 + k * (w + g);
      o.push(pill(cx, y + 74, w, 40, s, { size: 14, fill: k === 0 ? C.cream : k === n - 1 ? C.tealLight : '#dfe9f6', edge: k === 0 ? C.olive : k === n - 1 ? C.tealDark : C.blue }));
      if (k < n - 1) o.push(arrow(cx + w / 2 + 2, y + 74, cx + w / 2 + g - 2, y + 74, { w: 2.5, marker: 'ah' }));
    });
    o.push(line(572, y + 14, 572, y + 102, C.panelEdge, 2));
    o.push(t(590, y + 50, r.per, { size: 30, weight: 700, fill: C.rust }));
    o.push(t(590, y + 74, r.vol, { size: 15 }));
    o.push(t(590, y + 98, r.tot, { size: r.tot.length > 30 ? 13 : 15, weight: 700 }));
  });
  return fin('Place: what the producer earns in each channel', o, 156 + 3 * 128 + 8, [
    'Shorter channels earn more per pan, but not necessarily more in total.',
    'Direct: £30 − £12 − £6 delivery = £12.',
    'Retailer: sells to the retailer at £18, so £18 − £12 = £6.',
    'Wholesaler: sells to the wholesaler at £15, so £15 − £12 = £3.',
  ]);
}

export const figures = [
  { name: '01-channel-earn', after: '### Worked example 1: what the producer earns in each channel', svg: channels(),
    alt: 'Three channels of distribution for a pan that costs £12 to make and sells for £30. Direct, producer to consumer: £12 a pan, 5,000 pans, £60,000 less £25,000 website costs gives £35,000. Via a retailer, producer to retailer to consumer: £6 a pan, 20,000 pans, £120,000. Via a wholesaler, producer to wholesaler to retailer to consumer: £3 a pan, 50,000 pans, £150,000.',
    caption: 'Hollis Housewares: what the producer earns per pan and in total through three channels (invented figures).' },
];
