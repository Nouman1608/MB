// Figure for Cambridge A Level Geography 9696, 7.2 Landforms of tropical environments: granite, deep weathering then stripping.
import { C, svg, tx, rect, wrap, lines } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-landforms-of-tropical-environments';
const W = 900;
const SAP = '#e6d3a3', FRESH = '#8d8d97', CORE = '#b8b8c2';

function granite() {
  const o = [];
  const front = (x0) => `L${x0 + 260},282 L${x0 + 215},300 L${x0 + 175},255 L${x0 + 130},306 L${x0 + 90},262 L${x0 + 50},300 L${x0 + 10},285`;
  const ell = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${CORE}" stroke="${C.ink}" stroke-width="2.5"/>`;
  const panelsX = [30, 320, 610];
  // panel frames
  panelsX.forEach((x) => o.push(rect(x, 100, 270, 255, '#ffffff', C.panelEdge, 2.5, 12)));
  // 1: deep weathering
  let x0 = 30;
  o.push(`<polygon points="${x0 + 10},330 ${x0 + 260},330 ${front(x0).replace(/L/g, '')}" fill="${FRESH}" stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round"/>`.replace(`points="${x0 + 10},330 ${x0 + 260},330 `, `points="${x0 + 10},330 ${x0 + 260},330 `));
  o.push(`<polygon points="${x0 + 10},150 ${x0 + 260},150 ${x0 + 260},282 ${x0 + 215},300 ${x0 + 175},255 ${x0 + 130},306 ${x0 + 90},262 ${x0 + 50},300 ${x0 + 10},285" fill="${SAP}" stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round"/>`);
  o.push(ell(x0 + 55, 235, 22, 15), ell(x0 + 120, 215, 20, 14), ell(x0 + 205, 232, 22, 15));
  // 2: stripping
  x0 = 320;
  o.push(`<polygon points="${x0 + 10},330 ${x0 + 260},330 ${x0 + 260},282 ${x0 + 215},300 ${x0 + 175},255 ${x0 + 130},306 ${x0 + 90},262 ${x0 + 50},300 ${x0 + 10},285" fill="${FRESH}" stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round"/>`);
  o.push(`<polygon points="${x0 + 10},215 ${x0 + 70},210 ${x0 + 130},218 ${x0 + 190},205 ${x0 + 260},212 ${x0 + 260},282 ${x0 + 215},300 ${x0 + 175},255 ${x0 + 130},306 ${x0 + 90},262 ${x0 + 50},300 ${x0 + 10},285" fill="${SAP}" stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round"/>`);
  o.push(ell(x0 + 55, 232, 22, 15), ell(x0 + 205, 232, 22, 15));
  o.push(`<line x1="${x0 + 135}" y1="150" x2="${x0 + 135}" y2="198" stroke="${C.rust}" stroke-width="4" marker-end="url(#ahR)"/>`);
  o.push(tx(x0 + 148, 176, 'Erosion strips', { size: 15, weight: 700, fill: C.rust }));
  o.push(tx(x0 + 148, 194, 'the saprolite', { size: 15, weight: 700, fill: C.rust }));
  // 3: tors and bornhardt on a plain
  x0 = 610;
  o.push(`<polygon points="${x0 + 10},330 ${x0 + 260},330 ${x0 + 260},285 ${x0 + 10},285" fill="${FRESH}" stroke="${C.ink}" stroke-width="2.5"/>`);
  o.push(`<path d="M${x0 + 150},285 C${x0 + 150},200 ${x0 + 175},175 ${x0 + 205},175 C${x0 + 235},175 ${x0 + 255},200 ${x0 + 255},285 Z" fill="${FRESH}" stroke="${C.ink}" stroke-width="2.5"/>`);
  o.push(ell(x0 + 60, 268, 24, 17), ell(x0 + 60, 240, 20, 14), ell(x0 + 60, 217, 15, 11));
  o.push(tx(x0 + 60, 196, 'Tor', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(tx(x0 + 202, 160, 'Bornhardt', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(tx(x0 + 135, 135, 'Inselbergs above a plain', { size: 15, weight: 700, anchor: 'middle', fill: C.tealDark }));
  // labels inside panel 1
  o.push(tx(30 + 14, 133, 'Saprolite (rotted rock)', { size: 15, weight: 700 }));
  o.push(tx(30 + 14, 322, 'Fresh granite', { size: 15, weight: 700, fill: '#ffffff' }));
  o.push(tx(30 + 77, 192, 'Corestones', { size: 14, weight: 700, anchor: 'middle' }));
  const heads = ['1  Deep weathering', '2  Stripping', '3  Landforms'];
  const texts = [
    'Water enters along joints; feldspar rots to kaolinite, quartz survives. Closely jointed rock rots deeply; widely jointed rock survives as corestones.',
    'Uplift, a fall in base level or climate change lets erosion strip the saprolite.',
    'Corestones emerge as tors; large massive compartments as bornhardts. Together they form inselbergs.',
  ];
  panelsX.forEach((x, i) => {
    o.push(tx(x + 14, 392, heads[i], { size: 19, weight: 700, fill: C.tealDark }));
    o.push(lines(x + 14, 418, wrap(texts[i], 244, 15), { size: 15 }, 19));
  });
  o.push(tx(450, 528, 'Schematic cross-sections of granite: deep weathering, then stripping (the two-stage model).', { size: 14, anchor: 'middle', fill: C.muted }));
  return svg(W, 552, 'Granite: from weathering profile to landform', o.join('\n'));
}

export const figures = [
  { name: '01-granite-sequence', after: '## Granite and its weathering profile', svg: granite(),
    alt: 'Three schematic cross-sections of granite. First, deep weathering: saprolite with corestones above an irregular weathering front on fresh granite. Second, stripping: erosion removes the saprolite after uplift, a fall in base level or climate change. Third, landforms: corestones emerge as tors and large massive compartments as bornhardts, forming inselbergs above a plain.',
    caption: 'Deep weathering then stripping: corestones emerge as tors, massive compartments as bornhardts, and together they form inselbergs.' },
];
