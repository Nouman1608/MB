import { C, svg, t, tl, arrow, path } from '../style.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-ecosystems-5014-2027';
const box = (x, y, w, h, fill, edge, lines) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${edge}" stroke-width="2.5"/>` +
  lines.map((l, i) => t(x + w / 2, y + h / 2 + (i - (lines.length - 1) / 2) * 24 + 6, l[0], { size: l[1] || 18, weight: l[2] || 700, anchor: 'middle', fill: l[3] || C.ink })).join('');

const body =
  box(250, 100, 400, 60, '#dde8f5', C.blue, [['Carbon dioxide in the air', 20, 700, C.blue]]) +
  box(40, 280, 200, 70, '#e3efd9', '#4d7a36', [['Producers', 20, 700, '#355a22']]) +
  box(340, 280, 220, 70, '#fbf6e2', C.olive, [['Consumers', 20, 700, C.olive], ['prey to predators', 16, 400]]) +
  box(650, 280, 220, 70, C.panel, C.panelEdge, [['Dead matter and waste', 18, 700]]) +
  box(340, 450, 220, 70, '#f6e3d6', C.rust, [['Fossil fuels', 20, 700, '#7a3a14'], ['coal, oil, gas', 16, 400]]) +
  // photosynthesis: air -> producers
  arrow(300, 162, 172, 278) + t(262, 228, 'Photosynthesis', { size: 16, weight: 600, fill: C.tealDark }) +
  // respiration: producers -> air
  arrow(112, 278, 252, 150) + t(172, 210, 'Respiration', { size: 16, weight: 600, fill: C.tealDark, anchor: 'end' }) +
  // feeding
  arrow(244, 330, 336, 330) + t(290, 312, 'Feeding', { size: 16, weight: 600, fill: C.tealDark, anchor: 'middle' }) +
  // respiration: consumers -> air
  arrow(450, 278, 450, 164) + t(462, 226, 'Respiration', { size: 16, weight: 600, fill: C.tealDark }) +
  // decomposition: dead matter -> air
  arrow(712, 278, 640, 164) + t(702, 226, 'Decomposition', { size: 16, weight: 600, fill: C.tealDark }) + t(702, 246, '(decomposers respire)', { size: 15, fill: C.muted }) +
  // fossil fuel formation: dead matter -> fossil fuels
  arrow(740, 352, 564, 470) + t(664, 428, 'Fossil fuel formation', { size: 16, weight: 600, fill: C.tealDark }) + t(664, 448, '(millions of years)', { size: 15, fill: C.muted }) +
  // combustion: fossil fuels -> air (around the right-hand side)
  path('M562,498 L884,498 L884,130 L656,130', { stroke: C.ink, w: 3.5, extra: 'marker-end="url(#ah)"' }) + t(640, 488, 'Combustion', { size: 16, weight: 600, fill: C.tealDark, anchor: 'middle' }) +
  tl(40, 468, ['Human effect: combustion and', 'deforestation tip the balance', 'towards more carbon dioxide', 'in the air.'], { size: 16, weight: 600, fill: C.rust }, 22);

export const figures = [{
  name: '01-carbon-cycle',
  after: '## The carbon cycle (5.1.9)',
  alt: 'Carbon cycle diagram: carbon dioxide in the air is taken in by producers in photosynthesis; producers and consumers return it by respiration; producers are eaten by consumers in feeding; dead matter returns it by decomposition; dead matter forms fossil fuels over millions of years; combustion of fossil fuels returns carbon dioxide to the air.',
  caption: 'The six processes of the carbon cycle: photosynthesis, respiration, feeding, decomposition, formation of fossil fuels and combustion.',
  svg: svg(900, 548, 'The carbon cycle: six processes', body),
}];
