// OCR AS Economics H060, Opportunity cost: reading and shifting a PPC (no numbers).
import { C, svg, t, axes, dash, dot, arrow, mkPlot, lab, stack } from '../_ocr-as-economics-helpers.mjs';

export const slug = 'ocr-as-level-economics-h060-opportunity-cost';

const ppc = (s) => (u) => (u >= s ? 0 : s * Math.sqrt(1 - (u / s) * (u / s)));
function curvePath(p, s, col, sw, dashed) {
  const pts = [];
  for (let i = 0; i <= 90; i++) { const a = (Math.PI / 2) * (i / 90); pts.push(`${i ? 'L' : 'M'}${p.X(s * Math.sin(a)).toFixed(1)},${p.Y(s * Math.cos(a)).toFixed(1)}`); }
  return `<path d="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"${dashed ? ' stroke-dasharray="9 7"' : ''}/>`;
}

function diagram() {
  const p = mkPlot(100, 480, 370, 340);
  const o = [axes(p.x0, p.y0, p.w, p.h, 'Consumer goods', 'Capital goods')];
  o.push(curvePath(p, 0.94, C.rust, 3.5, true));
  o.push(curvePath(p, 0.82, C.blue, 5, false));
  o.push(lab(p.X(0.1), p.Y(0.82) - 8, 'PPC', C.blue, 19, 'start'));
  o.push(lab(p.X(0.94) + 8, p.Y(0.06), 'PPC1', C.rust, 17, 'start'));
  const A = [0.5, ppc(0.82)(0.5)], B = [0.32, 0.4], Cc = [0.74, 0.72];
  o.push(dot(p.X(A[0]), p.Y(A[1]), C.mustard, 9), dot(p.X(B[0]), p.Y(B[1]), '#ffffff', 9), dot(p.X(Cc[0]), p.Y(Cc[1]), '#ffffff', 9));
  o.push(lab(p.X(A[0]) - 6, p.Y(A[1]) - 14, 'A', C.ink, 19), lab(p.X(B[0]) + 14, p.Y(B[1]) + 6, 'B', C.ink, 19), lab(p.X(Cc[0]) + 14, p.Y(Cc[1]) - 8, 'C', C.ink, 19));
  const s = stack(530, 108, 350, [
    { title: 'Reading the PPC', body: ['A, on the curve: resources fully and efficiently used.', 'B, inside: unemployed or wasted resources.', 'C, outside: unattainable now.', 'Moving along the curve is a choice; the opportunity cost is the fall in the other good.', 'Concave shape: increasing opportunity cost. A straight line: constant opportunity cost.'], fill: C.tealLight, edge: C.tealDark, tsize: 19, bsize: 15 },
    { title: 'Shifting the PPC', body: ['Outward (PPC to PPC1): more or better resources, better technology.', 'Inward: loss of resources through disaster, war or emigration.', 'No shift: reducing unemployment only moves the economy toward the curve.'], fill: '#ffffff', edge: C.panelEdge, tsize: 19, bsize: 15 },
  ]);
  o.push(s.svg);
  return svg(900, Math.ceil(Math.max(580, s.bottom + 28)), 'The production possibility curve', o.join('\n'));
}

export const figures = [{
  name: '01-ppc-points-and-shifts',
  after: '## The production possibility curve',
  svg: diagram(),
  alt: 'Production possibility curve for capital goods and consumer goods, bowed outwards. Point A lies on the curve, point B inside it and point C outside it. A dashed outer curve PPC1 shows an outward shift. Cards explain what points on, inside and outside the curve mean, and what shifts the curve.',
  caption: 'Points on the PPC are efficient, inside are wasteful and outside are unattainable now; more or better resources shift the curve outward.',
}];
