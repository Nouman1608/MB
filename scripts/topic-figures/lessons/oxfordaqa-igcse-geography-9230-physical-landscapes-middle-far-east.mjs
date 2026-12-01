// Figures for OxfordAQA International GCSE Geography 9230, Physical landscapes in Middle and Far East (3.1.3.1).
// Lengths are the lesson's own approximate figures (Tigris 1 850, Euphrates 2 800, Mekong 4 350, Yellow 5 460, Yangtze 6 300 km).
import { C, svg, t } from '../style.mjs';
import { line, rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-geography-9230-physical-landscapes-middle-far-east';
const W = 900;

function rivers() {
  const o = [];
  const x0 = 200, k = 0.1; // px per km  (7 000 km -> 700 px is too wide, so use 0.085)
  const sc = 0.085;
  const data = [
    ['Yangtze', 6300, 'Tibetan Plateau', C.blue, '#dfe9f6'],
    ['Yellow River', 5460, 'Tibetan Plateau', C.blue, '#dfe9f6'],
    ['Mekong', 4350, 'Tibetan Plateau', C.blue, '#dfe9f6'],
    ['Euphrates', 2800, 'Eastern Turkey', C.rust, '#f3d9c8'],
    ['Tigris', 1850, 'Eastern Turkey', C.rust, '#f3d9c8'],
  ];
  for (let v = 0; v <= 6000; v += 2000) {
    o.push(line(x0 + v * sc, 112, x0 + v * sc, 422, C.panelEdge, 2));
    o.push(t(x0 + v * sc, 448, v === 0 ? '0' : `${v}`.replace(/(\d)(\d{3})$/, '$1 $2'), { size: 15, anchor: 'middle', fill: C.muted }));
  }
  o.push(t(x0 + 3000 * sc, 474, 'Length (km, approximate)', { size: 16, weight: 700, anchor: 'middle' }));
  data.forEach(([name, km, src, edge, fill], i) => {
    const y = 125 + i * 60;
    o.push(t(x0 - 14, y + 27, name, { size: 17, weight: 700, anchor: 'end' }));
    o.push(rect(x0, y, km * sc, 40, fill, edge, 3, 6));
    o.push(t(x0 + km * sc + 10, y + 26, `about ${String(km).replace(/(\d)(\d{3})$/, '$1 $2')}`, { size: 16, weight: 700, fill: edge }));
    o.push(t(x0 + 12, y + 26, `rises: ${src}`, { size: 14, fill: C.ink }));
  });
  o.push(rect(250, 495, 18, 18, '#dfe9f6', C.blue, 2.5, 3));
  o.push(t(276, 510, 'Far East rivers (rise on the Tibetan Plateau)', { size: 14 }));
  o.push(rect(250, 520, 18, 18, '#f3d9c8', C.rust, 2.5, 3));
  o.push(t(276, 535, 'Middle East rivers (rise in the mountains of Turkey)', { size: 14 }));
  const n = note(50, 558, 800, [
    'Many great Asian rivers rise on the Tibetan Plateau and flow out in different directions.',
    ['Middle East rivers rise in Turkey and Iran and flow through dry regions where water is scarce.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 558 + n.height + 40, 'Major rivers compared by length', o.join('\n'));
}

export const figures = [
  { name: '01-river-lengths', after: '## Major river systems', svg: rivers(),
    alt: 'Horizontal bar chart of approximate river lengths: Yangtze 6 300 km, Yellow River 5 460 km, Mekong 4 350 km, Euphrates 2 800 km and Tigris 1 850 km, with where each rises.',
    caption: 'Approximate lengths of five rivers from the lesson, and where they rise.' },
];
