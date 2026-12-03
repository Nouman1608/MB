// Figures for OxfordAQA International GCSE Geography 9230, Graphical skills (3.3.1.2).
// Lesson example: 120 land plots: residential 48, commercial 30, industrial 24, open space 18 (3 degrees each; 10 cm bar).
import { C, svg, t, path } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-geography-9230-graphical-skills';
const W = 900;

function pie() {
  const o = [];
  const data = [
    ['Residential', 48, 144, 40, '4.0', '#b5d3cf'],
    ['Commercial', 30, 90, 25, '2.5', '#d4b02e'],
    ['Industrial', 24, 72, 20, '2.0', '#e0a47e'],
    ['Open space', 18, 54, 15, '1.5', '#9db9de'],
  ];
  const cx = 230, cy = 270, r = 125;
  const pt = (a, rr = r) => [cx + rr * Math.sin((a * Math.PI) / 180), cy - rr * Math.cos((a * Math.PI) / 180)];
  let a0 = 0;
  data.forEach(([name, , deg, , , fill]) => {
    const a1 = a0 + deg, [x0, y0] = pt(a0), [x1, y1] = pt(a1);
    o.push(path(`M${cx},${cy} L${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${deg > 180 ? 1 : 0} 1 ${x1.toFixed(1)},${y1.toFixed(1)} Z`, { fill, stroke: C.ink, w: 3 }));
    const [lx, ly] = pt((a0 + a1) / 2, r * 0.62);
    o.push(t(lx.toFixed(1), (ly + 7).toFixed(1), `${deg}°`, { size: 21, weight: 700, anchor: 'middle' }));
    a0 = a1;
  });
  o.push(t(cx, cy + r + 34, 'Start at the top and work clockwise', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(t(440, 150, 'Each plot = 360 ÷ 120 = 3°', { size: 20, weight: 700, fill: C.tealDark }));
  data.forEach(([name, n, deg, pc, , fill], i) => {
    const y = 195 + i * 56;
    o.push(rect(440, y - 24, 34, 34, fill, C.ink, 2.5, 6));
    o.push(t(488, y - 8, name, { size: 19, weight: 700 }));
    o.push(t(488, y + 14, `${n} plots × 3 = ${deg}°  (${pc}%)`, { size: 16, fill: C.muted }));
  });
  o.push(t(440, 430, 'Check: 144 + 90 + 72 + 54 = 360', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(t(50, 492, 'Divided bar for the same data: 10 cm long, so each 10% = 1 cm', { size: 19, weight: 700 }));
  let x = 50;
  data.forEach(([name, , , pc, cm, fill]) => {
    const w = pc * 8;
    o.push(rect(x, 510, w, 56, fill, C.ink, 2.5, 0));
    o.push(t(x + w / 2, 535, `${cm} cm`, { size: 18, weight: 700, anchor: 'middle' }));
    o.push(t(x + w / 2, 556, name, { size: 13, anchor: 'middle' }));
    x += w;
  });
  o.push(t(50, 592, '0 cm', { size: 14, fill: C.muted }));
  o.push(t(850, 592, '10 cm', { size: 14, fill: C.muted, anchor: 'end' }));
  const n = note(50, 615, 800, [
    'Total of the sections: 4.0 + 2.5 + 2.0 + 1.5 = 10.0 cm.',
    ['Draw a circle, mark the start line and measure each angle with a protractor.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 615 + n.height + 40, 'Pie chart angles and a divided bar', o.join('\n'));
}

export const figures = [
  { name: '01-pie-and-divided-bar', after: '## Constructing graphs: general rules', svg: pie(),
    alt: 'A pie chart of 120 land plots with angles 144, 90, 72 and 54 degrees for residential, commercial, industrial and open space, and below it a 10 cm divided bar with sections 4.0, 2.5, 2.0 and 1.5 cm.',
    caption: 'The lesson’s worked example: 120 plots, 3° each, and the same data as a 10 cm divided bar.' },
];
