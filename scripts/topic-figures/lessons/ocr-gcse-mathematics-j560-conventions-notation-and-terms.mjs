// OCR GCSE Maths J560 8.01 Conventions, notation and terms: the four angle types.
import { C, t, ln, make, sector, arcPath, pt, box } from '../ocr-gcse-maths-j560-helpers.mjs';
export const slug = 'ocr-gcse-mathematics-j560-conventions-notation-and-terms';
const types = [
  ['Acute', '0° &lt; angle &lt; 90°', 50, 0],
  ['Right', '90°', 90, 1],
  ['Obtuse', '90° &lt; angle &lt; 180°', 135, 0],
  ['Reflex', '180° &lt; angle &lt; 360°', 240, 0],
];
const o = [];
types.forEach(([name, rng, ang, sq], i) => {
  const px = 25 + i * 212, cx = px + 100, cy = 270;
  o.push(`<rect x="${px}" y="125" width="200" height="270" rx="14" fill="#ffffff" stroke="${C.panelEdge}" stroke-width="2.5"/>`);
  o.push(t(px + 100, 162, name, { size: 24, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(sector(cx, cy, 45, 0, ang, ang > 180 ? '#f6e3d8' : '#f2e7b8', C.ink, 0.1));
  const [x0, y0] = pt(cx, cy, 80, 0), [x1, y1] = pt(cx, cy, 80, ang);
  o.push(ln(cx, cy, x0, y0, C.ink, 4), ln(cx, cy, x1, y1, C.ink, 4));
  if (sq) o.push(`<path d="M${cx + 20},${cy} L${cx + 20},${cy - 20} L${cx},${cy - 20}" fill="none" stroke="${C.ink}" stroke-width="3"/>`);
  else o.push(arcPath(cx, cy, 45, 0, ang, C.rust, 4));
  o.push(t(px + 100, 372, rng, { size: 17, anchor: 'middle' }));
});
o.push(box(25, 420, 850, 120, [
  ['Angle ABC has its vertex at B, the middle letter.', { weight: 700 }], ['Angle ABC is the same as angle CBA.', { weight: 700 }],
  ['Reflex angle at a point = 360° − the angle inside.', { weight: 400 }],
], { size: 19, fill: '#eef3f2', lh: 34 }));
export const figures = [{
  name: '01-angle-types', after: '## Naming angles',
  svg: make('conv', 575, 'Types of angle', o, 'Sizes are ranges; the diagrams are illustrations'),
  alt: 'Four angle diagrams: acute, between 0 and 90 degrees; right, 90 degrees, marked with a small square; obtuse, between 90 and 180 degrees; reflex, between 180 and 360 degrees. A note says angle ABC has its vertex at B and that a reflex angle at a point is 360 degrees minus the angle inside.',
  caption: 'Acute, right, obtuse and reflex angles. The vertex is the middle letter of an angle name.',
}];
