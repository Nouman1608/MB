// Figures for OxfordAQA International GCSE Geography 9230, Natural hazards (3.1.1.1).
// Factors are the lesson's own three sets: nature of the hazard, vulnerability, capacity to cope.
import { C, svg, t, arrow } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-geography-9230-natural-hazards';
const W = 900;

function risk() {
  const o = [];
  const cols = [
    ['The hazard', 'more severe', ['Magnitude', 'Frequency', 'Duration', 'Speed of onset', 'Predictability', 'Spatial extent'], C.cream, C.olive, '+'],
    ['Vulnerability', 'people more exposed', ['Population density', 'Urbanisation', 'Location', 'Poverty', 'Age and health', 'Building quality', 'Environmental change'], '#f3d9c8', C.rust, '+'],
    ['Capacity to cope', 'lower capacity', ['Wealth', 'Governance', 'Preparedness', 'Warning systems', 'Infrastructure', 'Aid and links'], C.tealLight, C.tealDark, '−'],
  ];
  cols.forEach(([h, sub, items, fill, edge, sign], i) => {
    const x = 40 + i * 280, w = 260;
    o.push(rect(x, 105, w, 290, fill, edge, 3.5, 16));
    o.push(t(x + w / 2, 142, h, { size: 23, weight: 700, anchor: 'middle', fill: edge }));
    o.push(t(x + w / 2, 166, sub, { size: 15, weight: 700, anchor: 'middle' }));
    items.forEach((it, k) => o.push(t(x + 30, 202 + k * 25, `• ${it}`, { size: 16 })));
    o.push(arrow(x + w / 2, 400, 450 + (i - 1) * 90, 450, { color: edge, marker: i === 0 ? 'ahO' : i === 1 ? 'ahR' : 'ahT', w: 4 }));
    o.push(t(x + w / 2 + (i === 1 ? 16 : i === 0 ? -14 : 14), 428, sign, { size: 26, weight: 700, fill: edge, anchor: 'middle' }));
  });
  o.push(rect(250, 452, 400, 64, '#ffffff', C.ink, 4, 16));
  o.push(t(450, 494, 'Higher hazard risk', { size: 26, weight: 700, anchor: 'middle' }));
  const n = note(40, 545, 820, [
    'Risk is higher when the hazard is more severe,',
    ['people are more vulnerable and capacity to cope is lower.', { weight: 700 }],
    ['A hazard becomes a disaster when it meets a vulnerable population and causes serious harm.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 545 + n.height + 40, 'What affects hazard risk', o.join('\n'));
}

export const figures = [
  { name: '01-hazard-risk-factors', after: '## Factors affecting hazard risk', svg: risk(),
    alt: 'Three columns of factors: the nature of the hazard, vulnerability and capacity to cope. The first two raise hazard risk (plus signs) and greater capacity to cope lowers it (minus sign).',
    caption: 'The three sets of factors behind hazard risk, from the lesson.' },
];
