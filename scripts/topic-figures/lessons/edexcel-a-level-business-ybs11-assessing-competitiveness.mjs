// Figure for Edexcel A-level Business YBS11, Assessing competitiveness: Marlow Components ratios, Year 1 and Year 2.
// Values are the lesson's own calculated ratios.
import { C, svg, t } from '../style.mjs';
import { line, rect, note } from '../shapes.mjs';

export const slug = 'edexcel-a-level-business-ybs11-assessing-competitiveness';
const W = 900;

function ratios() {
  const o = [];
  const base = 440, k = 8;
  o.push(line(60, base, 850, base, C.ink, 3));
  const groups = [
    ['Gross profit margin', 35.0, 31.8, 'fell'],
    ['Profit for year margin', 13.5, 9.8, 'fell'],
    ['ROCE', 21.4, 15.8, 'fell'],
    ['Gearing', 28.6, 33.3, 'rose'],
  ];
  o.push(rect(300, 96, 22, 22, C.cream, C.olive, 2.5, 3), t(330, 114, 'Year 1', { size: 18, weight: 700 }));
  o.push(rect(450, 96, 22, 22, C.teal, C.tealDark, 2.5, 3), t(480, 114, 'Year 2', { size: 18, weight: 700 }));
  groups.forEach(([name, a, b, dir], i) => {
    const gx = 85 + i * 195;
    o.push(rect(gx, base - a * k, 66, a * k, C.cream, C.olive, 3, 3));
    o.push(rect(gx + 70, base - b * k, 66, b * k, C.teal, C.tealDark, 3, 3));
    o.push(t(gx + 33, base - a * k - 10, `${a.toFixed(1)}%`, { size: 18, weight: 700, anchor: 'middle' }));
    o.push(t(gx + 103, base - b * k - 10, `${b.toFixed(1)}%`, { size: 18, weight: 700, anchor: 'middle' }));
    o.push(t(gx + 68, base + 28, name, { size: 16, weight: 700, anchor: 'middle' }));
    o.push(t(gx + 68, base + 50, dir, { size: 16, weight: 700, anchor: 'middle', fill: dir === 'fell' ? C.rust : C.olive }));
  });
  const n = note(60, 520, 780, [
    'Marlow Components, Year 1 to Year 2.',
    ['Margins and ROCE fell while gearing rose from 28.6% to 33.3%.', { fill: C.tealDark }],
    ['Revenue grew 10%, but cost of sales grew 15.4%, so the margins fell.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 520 + n.height + 40, 'Marlow Components: four ratios in Year 1 and Year 2', o.join('\n'));
}

export const figures = [
  { name: '01-marlow-ratios', after: '## Gearing and return on capital employed', svg: ratios(),
    alt: 'Grouped bar chart of Marlow Components ratios. Gross profit margin 35.0 percent in Year 1 and 31.8 percent in Year 2. Profit for the year margin 13.5 percent and 9.8 percent. ROCE 21.4 percent and 15.8 percent. Gearing 28.6 percent and 33.3 percent.',
    caption: 'Marlow Components: the margins and ROCE fell from Year 1 to Year 2, while gearing rose.' },
];
