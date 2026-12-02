// OCR GCSE Maths J560 8.04 Properties of polygons: lines of symmetry and order of rotation of the quadrilaterals.
import { C, t, ln, dsh, poly, make, box } from '../ocr-gcse-maths-j560-helpers.mjs';
export const slug = 'ocr-gcse-mathematics-j560-properties-of-polygons';
const o = [];
// shapes as vertex offsets from the panel centre (y down), with symmetry lines as [x1,y1,x2,y2] offsets
const sh = [
  ['Square', 4, 4, [[-50, -50], [50, -50], [50, 50], [-50, 50]], [[0, -66, 0, 66], [-66, 0, 66, 0], [-66, -66, 66, 66], [-66, 66, 66, -66]]],
  ['Rectangle', 2, 2, [[-75, -45], [75, -45], [75, 45], [-75, 45]], [[0, -62, 0, 62], [-92, 0, 92, 0]]],
  ['Rhombus', 2, 2, [[0, -56], [80, 0], [0, 56], [-80, 0]], [[0, -66, 0, 66], [-96, 0, 96, 0]]],
  ['Parallelogram', 0, 2, [[-80, 45], [35, 45], [80, -45], [-35, -45]], []],
  ['Kite', 1, 1, [[0, -62], [46, -10], [0, 54], [-46, -10]], [[0, -72, 0, 64]]],
  ['Trapezium (not isosceles)', 0, 1, [[-75, 45], [75, 45], [35, -45], [-15, -45]], []],
];
sh.forEach(([name, lines, order, pts, mir], i) => {
  const px = 25 + (i % 3) * 287, py = 125 + Math.floor(i / 3) * 225, cx = px + 137, cy = py + 108;
  o.push(`<rect x="${px}" y="${py}" width="275" height="212" rx="14" fill="#ffffff" stroke="${C.panelEdge}" stroke-width="2.5"/>`);
  o.push(t(px + 137, py + 32, name, { size: name.length > 14 ? 19 : 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(poly(pts.map(([x, y]) => [cx + x, cy + 4 + y]), '#f2e7b8', C.ink, 3.5));
  mir.forEach(([a, b, c, d]) => o.push(dsh(cx + a, cy + 4 + b, cx + c, cy + 4 + d, C.rust, 2.5)));
  o.push(t(px + 137, py + 205, `lines: ${lines}    order: ${order}`, { size: 19, weight: 700, anchor: 'middle' }));
});
o.push(box(25, 585, 850, 56, ['Regular n-sided polygon: n lines of symmetry, rotation order n.'], { size: 19, weight: 700, fill: '#eef3f2' }));
export const figures = [{
  name: '01-quadrilateral-symmetry', after: '## Symmetry',
  svg: make('poly', 665, 'Symmetry of the quadrilaterals', o, 'Dashed lines are lines of symmetry'),
  alt: 'Six quadrilaterals with their dashed lines of symmetry. Square: 4 lines, rotation order 4. Rectangle: 2 lines, order 2. Rhombus: 2 lines, order 2. Parallelogram: 0 lines, order 2. Kite: 1 line, order 1. Trapezium: 0 lines, order 1. A regular n-sided polygon has n lines of symmetry and rotation symmetry of order n.',
  caption: 'Lines of symmetry and order of rotation symmetry for the quadrilaterals. (An isosceles trapezium has 1 line of symmetry.)',
}];
