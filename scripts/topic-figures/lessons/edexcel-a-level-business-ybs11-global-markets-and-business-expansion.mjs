// Figure for Edexcel A-level Business YBS11, Global markets and business expansion: off-shoring (worked example 1).
import { C, svg, t } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'edexcel-a-level-business-ybs11-global-markets-and-business-expansion';
const W = 900;

function offshore() {
  const o = [];
  const x0 = 170, k = 6.8;
  const legend = [['Labour', C.cream, C.olive], ['Materials', C.tealLight, C.tealDark], ['Transport', '#f3d9c8', C.rust]];
  legend.forEach(([n, f, e], i) => {
    const x = 200 + i * 190;
    o.push(rect(x, 100, 22, 22, f, e, 2.5, 3), t(x + 32, 118, n, { size: 18, weight: 700 }));
  });
  const rows = [
    ['Home country', '$12/hr, 3 hrs per unit', 170, [36, 40, 4], 80],
    ['Overseas', '$4/hr, 5 hrs per unit', 290, [20, 40, 14], 74],
  ];
  rows.forEach(([name, sub, y, parts, total]) => {
    o.push(t(x0 - 16, y + 36, name, { size: 19, weight: 700, anchor: 'end' }));
    o.push(t(x0 - 16, y + 58, sub, { size: 13, anchor: 'end', fill: C.muted }));
    let x = x0;
    parts.forEach((v, i) => {
      const w = v * k;
      o.push(rect(x, y, w, 80, legend[i][1], legend[i][2], 3, 0));
      o.push(t(x + w / 2, y + 48, `$${v}`, { size: 20, weight: 700, anchor: 'middle' }));
      x += w;
    });
    o.push(t(x + 14, y + 48, `$${total} per unit`, { size: 20, weight: 700 }));
  });
  const n = note(50, 420, 800, [
    'Furniture maker: materials cost $40 per unit in both places.',
    ['Saving = $6 per unit; for 100,000 units = $600,000 a year.', { fill: C.tealDark }],
    ['The wage is 67% lower, but the saving is only 7.5% of the home cost.', { fill: C.rust }],
    ['Lower productivity and dearer transport eat most of the advantage.', { fill: C.rust }],
  ]);
  o.push(n.svg);
  return svg(W, 420 + n.height + 40, 'Off-shoring: cost per unit at home and overseas', o.join('\n'));
}

export const figures = [
  { name: '01-offshoring-unit-cost', after: '## Push and pull factors', svg: offshore(),
    alt: 'Two stacked bars of cost per unit for a furniture maker. At home: labour 36 dollars, materials 40 dollars, transport 4 dollars, total 80 dollars. Overseas: labour 20 dollars, materials 40 dollars, transport 14 dollars, total 74 dollars. The saving is 6 dollars per unit, 600,000 dollars a year for 100,000 units.',
    caption: 'Off-shoring saves $6 a unit, only 7.5% of the home cost, because productivity and transport costs absorb most of the wage gap.' },
];
