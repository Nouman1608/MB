import { svg } from '../style.mjs';
import { C, W, T, tc, table } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-graphs-and-charts';

const total = 175;
const parts = [['North', 102, '#b5d3cf', '58.29%', '209.8°'], ['South', 43, C.mustard, '24.57%', '88.5°'], ['East', 30, '#e4b79a', '17.14%', '61.7°']];
const cx = 235, cy = 330, r = 150;
let b = '';
let a0 = -Math.PI / 2;
const pt = (a, rad) => [cx + rad * Math.cos(a), cy + rad * Math.sin(a)];
parts.forEach(([name, v, fill, pc]) => {
  const da = (v / total) * 2 * Math.PI;
  const a1 = a0 + da;
  const [x0, y0] = pt(a0, r), [x1, y1] = pt(a1, r);
  b += `<path d="M${cx} ${cy} L${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 ${da > Math.PI ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${fill}" stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round"/>`;
  const [lx, ly] = pt(a0 + da / 2, name === 'North' ? r * 0.55 : r * 0.68);
  b += T(lx, ly - 2, name, { size: 19, weight: 700, anchor: 'middle' }) + T(lx, ly + 20, pc, { size: 17, anchor: 'middle' });
  a0 = a1;
});
const rows = [...parts.map(([n, v, , pc, ang]) => [n, String(v), pc, ang]), ['Total', '175', '100%', '360°']];
const tbl = table(470, 150, [100, 80, 110, 120], ['Region', 'Units', 'Share', 'Angle'], rows, { size: 18 });
b += tbl.svg;
b += T(470, 150 + tbl.h + 44, 'Share = value ÷ total × 100', { size: 18, weight: 700, fill: C.tealDark });
b += T(470, 150 + tbl.h + 74, 'Angle = value ÷ total × 360', { size: 18, weight: 700, fill: C.tealDark });
b += T(470, 150 + tbl.h + 112, 'Example: North 102 ÷ 175 = 58.29%', { size: 16, fill: C.muted });

export const figures = [{
  name: '01-pie-chart-figures',
  after: '## Formatting a chart',
  svg: svg(W, 530, 'Working out pie chart figures', b, 'Units: North 102, South 43, East 30; total 175'),
  alt: 'A pie chart of units sold: North 102 units is 58.29% with a sector angle of 209.8 degrees, South 43 units is 24.57% and 88.5 degrees, and East 30 units is 17.14% and 61.7 degrees. The total is 175 units, 100% and 360 degrees. Share equals value divided by total times 100, and angle equals value divided by total times 360.',
  caption: 'Pie chart figures: share = value ÷ total × 100 and angle = value ÷ total × 360. The shares add to 100% and the angles to 360 degrees.',
}];
