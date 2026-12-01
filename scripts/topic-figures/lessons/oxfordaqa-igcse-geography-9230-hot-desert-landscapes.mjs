// Figures for OxfordAQA International GCSE Geography 9230, Hot desert landscapes (3.1.4.1).
// Facts are the lesson's own: wind transport by grain size, dune parts (slip face about 30 to 35 degrees), alluvial fan sorting.
import { C, svg, t, arrow, path } from '../style.mjs';
import { dot, rect, note } from '../shapes.mjs';
import { wt } from './oxfordaqa-igcse-geography-9230-helpers.mjs';

export const slug = 'oxfordaqa-igcse-geography-9230-hot-desert-landscapes';
const W = 900;

function dune() {
  const o = [];
  const gy = 330;
  const P0 = [200, gy], P1 = [340, 318], P2 = [470, 235];
  const bez = (tt) => [(1 - tt) ** 2 * P0[0] + 2 * (1 - tt) * tt * P1[0] + tt * tt * P2[0], (1 - tt) ** 2 * P0[1] + 2 * (1 - tt) * tt * P1[1] + tt * tt * P2[1]];
  const surf = (x) => { let best = P0[1]; let bd = 1e9; for (let i = 0; i <= 200; i++) { const [bx, by] = bez(i / 200); if (Math.abs(bx - x) < bd) { bd = Math.abs(bx - x); best = by; } } return best; };
  o.push(rect(60, 100, 780, 230, '#e8f0f4', 'none', 0, 0));
  o.push(rect(60, gy, 780, 40, C.rock, C.rockDark, 2.5, 0));
  o.push(path(`M${P0[0]},${P0[1]} Q${P1[0]},${P1[1]} ${P2[0]},${P2[1]} L614,${gy} Z`, { fill: C.sand, stroke: C.rockDark, w: 3 }));
  o.push(arrow(80, 120, 200, 120, { color: C.blue, marker: 'ah', w: 5 }));
  o.push(t(140, 108, 'Wind', { size: 18, weight: 700, fill: C.blue, anchor: 'middle' }));
  o.push(`<circle cx="90" cy="${gy - 9}" r="9" fill="${C.rockDark}" stroke="${C.ink}" stroke-width="2"/>`, `<circle cx="130" cy="${gy - 9}" r="9" fill="${C.rockDark}" stroke="${C.ink}" stroke-width="2"/>`);
  o.push(arrow(146, gy - 9, 186, gy - 9, { color: C.rust, marker: 'ahR', w: 3 }));
  [[215, 265], [290, 340], [360, 410]].forEach(([a, b]) => {
    const ya = surf(a), yb = surf(b);
    o.push(path(`M${a},${ya - 4} Q${(a + b) / 2},${Math.min(ya, yb) - 38} ${b},${yb - 4}`, { stroke: C.olive, w: 3, extra: 'stroke-dasharray="2 6"' }));
    o.push(dot(b, yb - 8, C.mustard, 5));
  });
  [[270, 160], [315, 178], [365, 150], [410, 172], [460, 156]].forEach(([x, y]) => o.push(`<circle cx="${x}" cy="${y}" r="3" fill="${C.muted}"/>`));
  o.push(arrow(260, 130, 490, 130, { color: C.muted, marker: 'ah', w: 2.5, dash: '5 5' }));
  o.push(t(205, 203, 'Gentle windward slope', { size: 15, weight: 700 }));
  o.push(t(205, 221, 'sand pushed up by saltation', { size: 14 }));
  o.push(t(470, 218, 'Crest', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(640, 262, 'Slip face', { size: 15, weight: 700 }));
  o.push(t(640, 280, 'steeper, sheltered side;', { size: 13 }));
  o.push(t(640, 297, 'sand slides at about', { size: 13 }));
  o.push(t(640, 314, '30 to 35 degrees', { size: 13 }));
  o.push(arrow(660, 215, 790, 215, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(t(725, 200, 'Dune migrates downwind', { size: 14, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(130, 358, 'Ground', { size: 13, anchor: 'middle', fill: C.muted }));
  const cards = [
    ['Surface creep', 'Large grains', 'pushed and rolled along the surface', C.rust, '#f3d9c8'],
    ['Saltation', 'Medium grains (sand)', 'bounce in short hops close to the ground', C.olive, C.cream],
    ['Suspension', 'Very fine particles (dust)', 'carried high in the air, even between continents', C.muted, '#e6ebee'],
  ];
  cards.forEach(([h, s, d, edge, fill], i) => {
    const x = 50 + i * 270;
    o.push(rect(x, 395, 250, 112, fill, edge, 3, 14));
    o.push(t(x + 125, 425, h, { size: 20, weight: 700, anchor: 'middle', fill: edge }));
    o.push(t(x + 125, 449, s, { size: 15, weight: 700, anchor: 'middle' }));
    o.push(wt(x + 125, 472, d, 32, { size: 14, anchor: 'middle' }, 18).svg);
  });
  const n = note(50, 530, 800, ['Wind deposits sand when it loses energy: wind speed falls, or it meets an obstacle.']);
  o.push(n.svg);
  return svg(W, 530 + n.height + 40, 'Wind transport and a dune in cross-section', o.join('\n'));
}

function fan() {
  const o = [];
  const grain = (x, y, r, big) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.rockDark}"${big ? ` stroke="${C.ink}" stroke-width="2"` : ''}/>`;
  o.push(rect(60, 100, 780, 410, '#f6efd2', 'none', 0, 0));
  o.push(path('M60,100 L250,100 L250,230 L215,290 L250,330 L250,460 L60,460 Z', { fill: C.rock, stroke: C.rockDark, w: 3 }));
  o.push(t(150, 290, 'Mountains', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(t(150, 315, 'heavy rain, flash flood', { size: 14, anchor: 'middle' }));
  o.push(path('M215,290 L330,290', { stroke: C.blue, w: 12 }));
  o.push(arrow(260, 290, 335, 290, { color: C.blue, marker: 'ah', w: 6 }));
  o.push(t(280, 262, 'Wadi: narrow valley', { size: 14, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(path('M330,290 L660,130 Q790,290 660,450 Z', { fill: C.sand, stroke: C.rockDark, w: 3 }));
  [[355, 290, 16], [385, 276, 14], [385, 304, 14], [420, 262, 11], [420, 320, 11], [440, 291, 11]].forEach(([x, y, r]) => o.push(grain(x, y, r, true)));
  [[520, 240, 6], [520, 345, 6], [545, 292, 6], [500, 292, 6], [560, 215, 6], [560, 370, 6]].forEach(([x, y, r]) => o.push(grain(x, y, r, true)));
  [[640, 220, 2.5], [650, 292, 2.5], [640, 360, 2.5], [700, 250, 2.5], [705, 330, 2.5], [690, 292, 2.5], [610, 280, 2.5], [610, 310, 2.5]].forEach(([x, y, r]) => o.push(grain(x, y, r, false)));
  o.push(arrow(500, 160, 600, 190, { color: C.blue, marker: 'ah', w: 3 }));
  o.push(arrow(500, 425, 600, 395, { color: C.blue, marker: 'ah', w: 3 }));
  o.push(t(450, 125, 'Water spreads out, slows and sinks in', { size: 15, weight: 700, fill: C.blue, anchor: 'middle' }));
  o.push(t(395, 400, 'Boulders near the apex', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(t(700, 492, 'Finer material further out', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(t(450, 535, 'Seen from above. Over many floods the deposit builds a fan shape.', { size: 15, anchor: 'middle', fill: C.muted }));
  const n = note(50, 560, 800, [
    'Why a fan forms: the flood loses energy where the valley opens onto the plain.',
    ['It drops its load with the largest material first, so boulders end up near the mouth of the valley.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 560 + n.height + 40, 'How an alluvial fan is formed', o.join('\n'));
}

export const figures = [
  { name: '01-wind-transport-and-dune', after: '## Landforms made by the wind', svg: dune(),
    alt: 'Cross-section of a sand dune with wind blowing left to right, showing creep, saltation and suspension, a gentle windward slope, the crest and a steeper slip face, and three cards on how grains move.',
    caption: 'Surface creep, saltation and suspension, and the parts of a dune (a schematic, not to scale).' },
  { name: '02-alluvial-fan', after: '## Landforms made by water', svg: fan(),
    alt: 'Plan view of an alluvial fan: a flash flood leaves a wadi at the foot of the mountains, spreads out and drops boulders near the apex and finer material further out.',
    caption: 'How a flash flood builds an alluvial fan: boulders near the apex, finer material further out (schematic).' },
];
