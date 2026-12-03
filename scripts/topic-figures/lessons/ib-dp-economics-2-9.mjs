// Figures for IB DP Economics 2.9 Market failure: public goods.
// Numbers are the lesson's own: siren valuations 450 / 350 / 300 (total 1,100) against a cost of 900 kels;
// street lighting 4.2 million in-house against a 3.6 million bid plus 0.3 million monitoring.
import { C, t, arrow, rect, line, dash, card, wrap, finish } from './_ibdp-economics-helpers.mjs';

export const slug = 'ib-dp-economics-2-9';

// ---------- 1. Classification grid ----------
function grid() {
  const o = [];
  const cx = [200, 535], cw = 315;
  o.push(t(cx[0] + cw / 2, 124, 'Excludable', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(t(cx[1] + cw / 2, 124, 'Non-excludable', { size: 20, weight: 700, anchor: 'middle' }));
  const rows = [
    ['Rivalrous', [['Private goods', 'A bicycle, a meal', C.cream, C.olive], ['Common pool resources', 'An open fishery, groundwater', '#f3d9c8', C.rust]]],
    ['Non-rivalrous', [['Charged, but no crowding', 'A streaming subscription, an uncongested toll bridge', '#dfe9f6', C.blue], ['Public goods', 'National defence, a flood barrier, a lighthouse beam', C.tealLight, C.tealDark]]],
  ];
  rows.forEach(([lab, cells], r) => {
    const y = 145 + r * 180;
    o.push(rect(50, y, 140, 160, C.panel, C.panelEdge, 2.5, 12));
    o.push(t(120, y + 86, lab, { size: 19, weight: 700, anchor: 'middle' }));
    cells.forEach(([title, body, fill, edge], c) => o.push(card(cx[c], y, cw, 160, { fill, edge, title, body, chars: 32, size: 17, tsize: 21 })));
  });
  return finish('Public goods: the two tests', o, 525, [
    'Public good: non-rivalrous and non-excludable. Private good: rivalrous and excludable.',
    'Street lighting in Kelmoor’s old town: one more pedestrian does not dim the lamps,',
    'and non-payers cannot be stopped. A city road at 3 a.m. is public; at rush hour it is rivalrous.',
  ]);
}

// ---------- 2. Flood siren valuations ----------
function siren() {
  const o = [];
  const y0 = 440, sc = 0.27, X = (v) => y0 - v * sc;
  o.push(line(80, y0, 830, y0, C.ink, 3));
  // cost line
  o.push(dash(80, X(900), 745, X(900), C.rust, 3));
  o.push(t(752, X(900) + 6, 'Cost 900', { size: 16, weight: 700, fill: C.rust }));
  const farms = [['Ashby', 450], ['Brennan', 350], ['Corrie', 300]];
  farms.forEach(([n, v], i) => {
    const x = 110 + i * 130;
    o.push(rect(x, X(v), 90, v * sc, C.teal, C.tealDark, 3));
    o.push(t(x + 45, X(v) - 10, String(v), { size: 20, weight: 700, anchor: 'middle' }));
    o.push(t(x + 45, y0 + 28, n, { size: 17, weight: 700, anchor: 'middle' }));
  });
  o.push(t(245, y0 + 56, 'Each farm alone: below 900', { size: 15, anchor: 'middle', fill: C.muted }));
  // stacked
  let base = y0;
  const cols = [C.teal, C.sand, '#dfe9f6'];
  const edges = [C.tealDark, C.olive, C.blue];
  farms.forEach(([n, v], i) => {
    const h = v * sc;
    o.push(rect(560, base - h, 130, h, cols[i], edges[i], 3));
    o.push(t(625, base - h / 2 + 6, `${n} ${v}`, { size: 17, weight: 700, anchor: 'middle' }));
    base -= h;
  });
  o.push(t(625, X(1100) - 12, 'Total 1,100', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(t(625, y0 + 28, 'Summed valuations', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(625, y0 + 56, 'One shared unit', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(t(80, 112, 'Value of the siren to each farm (kels per year)', { size: 17, weight: 700 }));
  return finish('Flood warning siren: why the market does not build it', o, 520, [
    'The siren is non-rivalrous, so society’s benefit is the sum of valuations: 1,100 kels.',
    'Benefit 1,100 exceeds cost 900: net benefit 1,100 - 900 = 200 kels.',
    'No farm values it at 900 or more, and each can free ride, so a firm cannot cover its costs.',
    ['Result: a worthwhile good goes unprovided: market failure.', { fill: C.rust, weight: 700 }],
  ]);
}

// ---------- 3. Contracting out ----------
function contracting() {
  const o = [];
  const x0 = 110, sc = 130; // million kels -> px
  o.push(t(x0, 112, 'Annual cost of street lighting in Kelmoor (million kels)', { size: 17, weight: 700 }));
  o.push(t(60, 190, 'In-house', { size: 18, weight: 700 }));
  o.push(rect(x0 + 100, 150, 4.2 * sc, 70, C.sand, C.olive, 3));
  o.push(t(x0 + 100 + 4.2 * sc / 2, 193, '4.2', { size: 24, weight: 700, anchor: 'middle' }));
  o.push(t(60, 310, 'Contracted out', { size: 18, weight: 700 }));
  o.push(rect(x0 + 100, 270, 3.6 * sc, 70, C.teal, C.tealDark, 3));
  o.push(t(x0 + 100 + 3.6 * sc / 2, 313, '3.6 bid', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(rect(x0 + 100 + 3.6 * sc, 270, 0.3 * sc, 70, '#f3d9c8', C.rust, 3));
  o.push(t(x0 + 100 + 3.6 * sc + 0.3 * sc / 2, 392, '0.3 monitoring', { size: 16, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(x0 + 100 + 3.9 * sc + 10, 250, 'Saving 0.3', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(arrow(x0 + 100 + 3.6 * sc + 0.15 * sc, 376, x0 + 100 + 3.6 * sc + 0.15 * sc, 346, { color: C.rust, marker: 'ahR', w: 2.5 }));
  o.push(dash(x0 + 100 + 3.9 * sc, 150, x0 + 100 + 3.9 * sc, 345, C.ink));
  o.push(t(x0 + 100 + 3.9 * sc, 142, 'Total 3.9', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(line(x0 + 100, 135, x0 + 100, 350, C.ink, 3));
  return finish('Contracting out: the saving and its limits', o, 430, [
    'Cost of contracting out = 3.6 + 0.3 = 3.9 million kels.',
    'Saving = 4.2 - 3.9 = 0.3 million kels, about 7.1% of the current cost.',
    'The saving only matters if quality holds: lamp repair times are easy to specify,',
    'but the quality of a public health campaign is much harder to write into a contract.',
  ]);
}

export const figures = [
  { name: '01-public-goods-grid', after: '## The two tests', svg: grid(),
    alt: 'Two by two grid. Rivalrous and excludable: private goods such as a bicycle or a meal. Rivalrous and non-excludable: common pool resources such as an open fishery or groundwater. Non-rivalrous and excludable: goods with a charge but no crowding, such as a streaming subscription. Non-rivalrous and non-excludable: public goods such as national defence, a flood barrier or a lighthouse beam.',
    caption: 'Using both tests, rivalry and excludability, to classify goods.' },
  { name: '02-flood-siren-valuations', after: '## The free rider problem in numbers', svg: siren(),
    alt: 'Bar chart. Three farms value a flood siren at 450, 350 and 300 kels a year, each below the cost of 900 kels. A stacked bar shows the sum of 1,100 kels, which exceeds the cost, so the siren is worth providing, but no single farm will buy it.',
    caption: 'The siren is worth 1,100 kels to society and costs 900, yet no single farm will pay for it.' },
  { name: '03-contracting-out-costs', after: '### Contracting out to the private sector', svg: contracting(),
    alt: 'Bar chart of street lighting costs in Kelmoor. In-house cost is 4.2 million kels. Contracting out costs a 3.6 million bid plus 0.3 million monitoring, a total of 3.9 million, a saving of 0.3 million or about 7.1%.',
    caption: 'Contracting out saves 0.3 million kels only once monitoring costs are counted.' },
];
