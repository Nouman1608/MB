// Figures for OxfordAQA International GCSE Geography 9230, Tropical rainforests (3.1.2.2).
// Heights are the lesson's own: emergent 40 to 60 m, canopy 25 to 40 m (understorey and floor have no heights given).
import { C, svg, t } from '../style.mjs';
import { line, rect, note } from '../shapes.mjs';
import { wt } from './oxfordaqa-igcse-geography-9230-helpers.mjs';

export const slug = 'oxfordaqa-igcse-geography-9230-tropical-rainforests';
const W = 900;

function layers() {
  const o = [];
  const gy = 440, Y = (m) => gy - m * 5; // 60 m -> 140
  const bx = 110, bw = 420;
  o.push(rect(bx, Y(60), bw, Y(40) - Y(60), '#e3eefa', 'none', 0, 0));
  o.push(rect(bx, Y(40), bw, Y(25) - Y(40), '#cfe6bd', 'none', 0, 0));
  o.push(rect(bx, Y(25), bw, 410 - Y(25), '#a9cf92', 'none', 0, 0));
  o.push(rect(bx, 410, bw, gy - 410, '#6b5a3b', 'none', 0, 0));
  // trees
  const trunk = (x, top) => `<rect x="${x - 5}" y="${top}" width="10" height="${gy - top}" fill="#6b5a3b"/>`;
  const crown = (x, y, rx, ry, f) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="#2f5a2a" stroke-width="2.5"/>`;
  [[190, Y(52)], [400, Y(58)]].forEach(([x, y]) => o.push(trunk(x, y), crown(x, y, 50, 24, '#4f8f3d')));
  for (let x = 140; x <= 500; x += 50) { o.push(trunk(x, Y(36))); }
  for (let x = 140; x <= 500; x += 50) o.push(crown(x, Y(33), 38, 19, '#5da048'));
  [[165, 395], [270, 385], [345, 395], [455, 390]].forEach(([x, y]) => o.push(crown(x, y, 26, 14, '#79b25f')));
  o.push(line(bx, gy, bx + bw, gy, '#3b2f1c', 4));
  // height scale
  o.push(line(bx - 8, Y(0), bx - 8, Y(60), C.ink, 3));
  [[0, '0'], [25, '25 m'], [40, '40 m'], [60, '60 m']].forEach(([m, l]) => { o.push(line(bx - 14, Y(m), bx - 2, Y(m), C.ink, 3)); o.push(t(bx - 20, Y(m) + 5, l, { size: 14, weight: 700, anchor: 'end' })); });
  // labels
  const lab = [
    [Y(50), 'Emergent layer', 'Tallest trees, 40 to 60 m, crowns above the roof'],
    [Y(32.5), 'Canopy', 'About 25 to 40 m; dense, captures most sunlight, home to most animals'],
    [Y(17), 'Understorey', 'Shade-loving trees and young plants'],
    [432, 'Forest floor', 'Dark and bare: very little light arrives'],
  ];
  lab.forEach(([y, h, d], i) => {
    o.push(line(bx + bw + 6, y, bx + bw + 24, y, C.ink, 2));
    o.push(t(bx + bw + 32, y - 2, h, { size: 17, weight: 700 }));
    o.push(wt(bx + bw + 32, y + 16, d, 27, { size: 13 }, 16).svg);
  });
  const n = note(50, 478, 800, [
    'Climate: hot and wet all year, about 26 to 28°C every month, over 2 000 mm of rain a year.',
    ['Nutrients are stored in the plants, not the soil:', { fill: C.tealDark }],
    ['fast decay, quick uptake by shallow roots, leaching by heavy rain.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 478 + n.height + 40, 'Layers of a tropical rainforest', o.join('\n'));
}

export const figures = [
  { name: '01-rainforest-layers', after: '## Physical characteristics', svg: layers(),
    alt: 'Cross-section of a tropical rainforest with height scale in metres showing the emergent layer at 40 to 60 m, the canopy at about 25 to 40 m, the understorey and the dark forest floor.',
    caption: 'The layers of a tropical rainforest, with the lesson’s heights (schematic).' },
];
