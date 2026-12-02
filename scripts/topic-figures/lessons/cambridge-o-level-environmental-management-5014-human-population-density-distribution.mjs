import { C, svg, t, tl, panel } from '../style.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-human-population-density-distribution';

const ys = [140, 183, 227, 270, 314, 357, 400];
// half-widths of the schematic pyramid at each y (top to bottom)
const shape = (cx, hw, fill, edge) => {
  const right = ys.map((y, i) => `${cx + hw[i]},${y}`);
  const left = ys.map((y, i) => `${cx - hw[i]},${y}`).reverse();
  return `<polygon points="${[...right, ...left].join(' ')}" fill="${fill}" stroke="${edge}" stroke-width="3" stroke-linejoin="round"/>` +
    [227, 314].map((y, i) => `<line x1="${cx - hw[ys.indexOf(y)]}" y1="${y}" x2="${cx + hw[ys.indexOf(y)]}" y2="${y}" stroke="${edge}" stroke-width="1.5" stroke-dasharray="6 5"/>`).join('');
};
const bands = (x) => t(x, 190, '65 and over', { size: 15, fill: C.muted }) + t(x, 275, '15-64', { size: 15, fill: C.muted }) + t(x, 362, '0-14', { size: 15, fill: C.muted });
const facts = (x, rows) => rows.map(([k, v], i) => t(x, 458 + i * 29, k, { size: 17, weight: 700 }) + (Array.isArray(v) ? v : [v]).map((l, j) => t(x + 150, 458 + i * 29 + j * 22, l, { size: 17 })).join('')).join('');

const body =
  panel(25, 100, 420, 580) + panel(455, 100, 420, 580) +
  t(235, 128, 'LIC (low-income country)', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }) +
  t(665, 128, 'HIC (high-income country)', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }) +
  shape(250, [12, 20, 34, 55, 84, 117, 150], '#f6e3d6', C.rust) + bands(38) +
  shape(675, [58, 64, 70, 74, 76, 68, 62], C.tealLight, C.tealDark) + bands(468) +
  facts(40, [['Base', 'Wide'], ['Sides', 'Concave, steep narrowing'], ['Top', 'Narrow'], ['Birth rate', 'High'], ['Life expectancy', 'Lower'], ['Main dependants', 'Young'], ['Needs', ['Schools, child health,', 'future jobs']]]) +
  facts(470, [['Base', 'Narrow'], ['Sides', 'Straighter'], ['Top', 'Wide'], ['Birth rate', 'Low'], ['Life expectancy', 'Higher'], ['Main dependants', 'Increasingly elderly'], ['Needs', ['Pensions, elderly', 'healthcare, care']]]) +
  t(450, 702, 'Schematic population pyramid shapes, not to scale.', { size: 15, italic: true, fill: C.muted, anchor: 'middle' }) + t(450, 722, 'Young dependants 0-14; working population 15-64; elderly dependants 65 and over.', { size: 15, italic: true, fill: C.muted, anchor: 'middle' });

export const figures = [{
  name: '01-lic-hic-pyramids',
  after: '## Comparing an LIC and an HIC (7.1.4)',
  alt: 'Two schematic population pyramids. LIC: wide base, concave steeply narrowing sides, narrow top, high birth rate, lower life expectancy, mainly young dependants, needs schools, child health and future jobs. HIC: narrow base, straighter sides, wide top, low birth rate, higher life expectancy, increasingly elderly dependants, needs pensions, elderly healthcare and care.',
  caption: 'Schematic population pyramid shapes for a low-income and a high-income country.',
  svg: svg(900, 740, 'Population pyramids: LIC and HIC', body),
}];
