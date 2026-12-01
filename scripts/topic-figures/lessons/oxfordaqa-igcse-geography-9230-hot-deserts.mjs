// Figures for OxfordAQA International GCSE Geography 9230, Hot deserts (3.1.2.3).
// The downward cycle of desertification is the lesson's own chain; strategies are the lesson's list.
import { C, svg, t, arrow } from '../style.mjs';
import { rect, note } from '../shapes.mjs';
import { wt } from './oxfordaqa-igcse-geography-9230-helpers.mjs';

export const slug = 'oxfordaqa-igcse-geography-9230-hot-deserts';
const W = 900;

// point on a box edge facing (dx, dy)
const edge = (cx, cy, hw, hh, dx, dy) => { const s = Math.min(hw / Math.abs(dx || 1e-9), hh / Math.abs(dy || 1e-9)); return [cx + dx * s, cy + dy * s]; };

function cycle() {
  const o = [];
  const hw = 105, hh = 34;
  const nodes = [
    [450, 135, 'Population growth', 'More people need food, fuel and water', C.cream, C.olive],
    [690, 245, 'More grazing, fuel wood cutting and cultivation', 'Overgrazing, trees cut, crops grown without rest', '#f3d9c8', C.rust],
    [600, 420, 'Soil erosion', 'Bare soil blown or washed away', '#f3d9c8', C.rust],
    [300, 420, 'Lower yields', 'Less food from the land', '#dfe9f6', C.blue],
    [210, 245, 'People farm more land', 'Pushed to use more land', '#dfe9f6', C.blue],
  ];
  const pairs = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 1]];
  pairs.forEach(([a, b], k) => {
    const [ax, ay] = nodes[a], [bx, by] = nodes[b];
    const dx = bx - ax, dy = by - ay;
    const [x1, y1] = edge(ax, ay, hw + 6, hh + 6, dx, dy);
    const [x2, y2] = edge(bx, by, hw + 10, hh + 10, -dx, -dy);
    const back = k === 4;
    o.push(arrow(x1, y1, x2, y2, { color: back ? C.rust : C.ink, marker: back ? 'ahR' : 'ah', w: 4, dash: back ? '8 6' : '' }));
  });
  nodes.forEach(([x, y, head, sub, fill, edgeC]) => {
    o.push(rect(x - hw, y - hh - 6, hw * 2, hh * 2 + 12, fill, edgeC, 3, 14));
    const nh = wt(0, 0, head, 25, {}, 18).lines, ns = wt(0, 0, sub, 30, {}, 15).lines;
    const top = y - (nh * 18 + ns * 15 + 4) / 2 + 13;
    const h = wt(x, top, head, 25, { size: 15, weight: 700, anchor: 'middle' }, 18);
    o.push(h.svg);
    o.push(wt(x, top + h.height + 3, sub, 30, { size: 12, anchor: 'middle', fill: C.muted }, 15).svg);
  });
  o.push(t(450, 322, 'A downward cycle', { size: 22, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(450, 346, 'of land degradation', { size: 18, anchor: 'middle', fill: C.rust }));
  const n = note(50, 505, 800, [
    'Breaking the cycle (strategies to reduce the risk):',
    ['Water and soil management: stone lines and bunds, planting pits, drip irrigation.', { fill: C.tealDark }],
    ['Tree planting: shelterbelts reduce wind speed, bind the soil and give shade, fuel and fodder.', { fill: C.tealDark }],
    ['Climate change adds to the pressure with less or more erratic rain.', { fill: C.muted }],
  ]);
  o.push(n.svg);
  return svg(W, 505 + n.height + 40, 'Desertification on the desert fringe', o.join('\n'));
}

export const figures = [
  { name: '01-desertification-cycle', after: '## Desertification', svg: cycle(),
    alt: 'Cycle diagram: population growth leads to more grazing, fuel wood cutting and cultivation, then soil erosion, lower yields and people farming more land, which feeds back into more pressure on the land. Below: strategies of water and soil management and tree planting.',
    caption: 'The downward cycle of desertification and the strategies that break it, from the lesson.' },
];
