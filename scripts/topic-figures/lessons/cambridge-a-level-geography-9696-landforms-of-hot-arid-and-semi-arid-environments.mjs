// Figure for Cambridge A Level Geography 9696, 10.2 Landforms of hot arid and semi-arid environments: dune types in plan view.
import { C, svg, tx, rect, wrap, lines } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-landforms-of-hot-arid-and-semi-arid-environments';
const W = 900;
const SAND = C.sand, EDGE = C.olive;

function dunes() {
  const o = [];
  const g = (cx, cy, inner) => `<g transform="translate(${cx},${cy})">${inner}</g>`;
  const sh = (d, extra = '') => `<path d="${d}" fill="${SAND}" stroke="${EDGE}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
  const ridge = (d) => `<path d="${d}" fill="none" stroke="${EDGE}" stroke-width="9" stroke-linecap="round"/>`;
  const wind = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.blue}" stroke-width="3" marker-end="url(#ah)"/>`;
  const glyphs = [
    // barchan: crescent, horns pointing downwind (right)
    g(0, 0, wind(-60, 0, -40, 0) + sh('M32,-40 C-46,-38 -46,38 32,40 C2,24 2,-24 32,-40 Z')),
    // transverse: ridges at right angles to the wind
    g(0, 0, wind(-70, 0, -52, 0) + ridge('M-30,-42 C-20,-20 -40,-8 -30,10 C-22,24 -36,34 -30,42') + ridge('M0,-42 C10,-20 -10,-8 0,10 C8,24 -6,34 0,42') + ridge('M30,-42 C40,-20 20,-8 30,10 C38,24 24,34 30,42')),
    // seif: long ridges parallel to the overall wind
    g(0, 0, ridge('M-50,-26 C-20,-32 20,-20 50,-26') + ridge('M-50,0 C-20,-6 20,6 50,0') + ridge('M-50,26 C-20,20 20,32 50,26')),
    // star: radiating arms
    g(0, 0, [0, 72, 144, 216, 288].map((a) => `<line x1="0" y1="0" x2="${(44 * Math.cos(a * Math.PI / 180)).toFixed(1)}" y2="${(44 * Math.sin(a * Math.PI / 180)).toFixed(1)}" stroke="${EDGE}" stroke-width="12" stroke-linecap="round"/>`).join('') + `<circle cx="0" cy="0" r="9" fill="${EDGE}"/>`),
    // parabolic: U-shape, arms pointing upwind (left)
    g(0, 0, wind(-70, 0, -52, 0) + `<path d="M-40,-36 C20,-36 42,-18 42,0 C42,18 20,36 -40,36" fill="none" stroke="${EDGE}" stroke-width="10" stroke-linecap="round"/>`),
  ];
  const cards = [
    ['Barchan', 'One direction', 'Limited', 'Crescent, horns pointing downwind'],
    ['Transverse', 'One direction', 'Plentiful', 'Ridges at right angles to the wind'],
    ['Seif', 'Two directions', 'Moderate', 'Long ridges parallel to the overall wind'],
    ['Star', 'More than two directions', 'Plentiful', 'Radiating arms; grows upward'],
    ['Parabolic', 'One direction, with vegetation', 'Moderate', 'U-shape, arms pointing upwind'],
  ];
  cards.forEach(([name, wnd, sand, form], i) => {
    const x = 30 + i * 170, w = 160;
    o.push(rect(x, 100, w, 430, '#ffffff', C.panelEdge, 2.5, 12));
    o.push(tx(x + w / 2, 134, name, { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
    o.push(rect(x + 10, 150, w - 20, 130, '#faf3dc', C.panelEdge, 1.5, 8));
    o.push(glyphs[i].replace('translate(0,0)', `translate(${x + w / 2},215)`));
    let y = 310; const ys = [310, 386, 442]; let ri = 0;
    [['Wind', wnd], ['Sand supply', sand], ['Form', form]].forEach(([lab, val]) => {
      y = ys[ri++]; o.push(tx(x + 14, y, lab, { size: 14, weight: 700, fill: C.muted }));
      const ls = wrap(val, w - 28, 16);
      o.push(lines(x + 14, y + 22, ls, { size: 16 }, 20));
      y += 22 + ls.length * 20 + 14;
    });
  });
  o.push(tx(450, 560, 'Plan-view sketches (looking down). Dark arrows show the wind where it has one dominant direction.', { size: 14, anchor: 'middle', fill: C.muted }));
  return svg(W, 584, 'Five types of sand dune', o.join('\n'));
}

export const figures = [
  { name: '01-dune-types', after: '## Sand dunes: form and movement', svg: dunes(),
    alt: 'Plan-view sketches of five dune types. Barchan: one wind direction, limited sand, a crescent with horns pointing downwind. Transverse: one direction, plentiful sand, ridges at right angles to the wind. Seif: two directions, moderate sand, long ridges parallel to the overall wind. Star: more than two directions, plentiful sand, radiating arms that grow upward. Parabolic: one direction with vegetation, moderate sand, a U-shape with arms pointing upwind.',
    caption: 'Dune types by wind regime, sand supply and form, in plan view.' },
];

