// Figure for Cambridge O Level Economics 2281, PPC diagrams (1.4): points under, on and beyond the curve, and a shift.
// Qualitative only: the study guide and revision notes use different example numbers.
import { C, svg, t, arrow, note, dot, smooth, W } from './_cambridge-o-level-economics-helpers.mjs';
import { axes } from '../shapes.mjs';

export const slug = 'cambridge-o-level-economics-2281-production-possibility-curve-ppc-diagrams';

function ppc() {
  const o = [axes(110, 430, 640, 340, 'Good X', 'Good Y')];
  o.push(smooth([[110, 150], [230, 160], [350, 195], [460, 270], [560, 430]], C.ink, 5));
  o.push(smooth([[110, 95], [250, 105], [400, 142], [530, 225], [640, 430]], C.rust, 4.5).replace('<path ', '<path stroke-dasharray="12 8" '));
  o.push(t(170, 146, 'PPC1', { size: 19, weight: 700 }));
  o.push(t(250, 84, 'PPC2', { size: 19, weight: 700, fill: C.rust }));
  o.push(arrow(552, 396, 600, 396, { color: C.rust, marker: 'ahR', w: 3.5 }));
  o.push(dot(350, 195, C.mustard, 10), t(368, 190, 'A', { size: 20, weight: 700 }));
  o.push(dot(250, 330, '#ffffff', 10), t(268, 336, 'B', { size: 20, weight: 700 }));
  o.push(dot(542, 330, C.blue, 10), t(558, 336, 'C', { size: 20, weight: 700 }));
  const n = note(50, 498, 800, [
    'A on the curve: all resources fully and efficiently used.',
    ['B under the curve: unemployed or inefficiently used resources.', { fill: C.rust }],
    ['C beyond the curve: not attainable now; needs an outward shift (more or better resources).', { fill: C.blue }],
    'Moving along the curve gives up one good for the other; an outward shift raises capacity.',
  ]);
  o.push(n.svg);
  return svg(W, 498 + n.height + 36, 'PPC: under, on and beyond the curve', o.join('\n'));
}

export const figures = [
  { name: '01-points-and-shift', after: '## 1.4.2 Points under, on and beyond the curve', svg: ppc(),
    alt: 'Production possibility curve PPC1 bowed outwards, with Good X on the horizontal axis and Good Y on the vertical axis. Point A lies on the curve, showing full and efficient use of resources. Point B lies inside the curve, showing unemployed or inefficiently used resources. Point C lies outside the curve, which is not attainable with current resources and technology. A dashed curve PPC2 further out shows an outward shift in productive capacity.',
    caption: 'On the curve is efficient, inside is wasteful, outside is unattainable until the curve shifts out.' },
];
