// OCR GCSE Maths J560 8.06 Three-dimensional shapes: faces, edges and vertices of a prism and a pyramid.
import { C, t, ln, dsh, poly, circ, make, box } from '../ocr-gcse-maths-j560-helpers.mjs';
export const slug = 'ocr-gcse-mathematics-j560-three-dimensional-shapes';
const o = [];
const sh = (a) => ln(...a, C.ink, 4);
const hid = (a) => dsh(...a, C.muted, 3);
const panelBox = (x, head) => `<rect x="${x}" y="125" width="415" height="300" rx="14" fill="#fff" stroke="${C.panelEdge}" stroke-width="2.5"/>` + t(x + 207, 160, head, { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark });
// triangular prism (oblique view; receding edges go up and right)
{
  o.push(panelBox(25, 'Triangular prism'));
  const A = [95, 380], B = [235, 380], Cc = [165, 285], d = [85, -50];
  const A2 = [A[0] + d[0], A[1] + d[1]], B2 = [B[0] + d[0], B[1] + d[1]], C2 = [Cc[0] + d[0], Cc[1] + d[1]];
  o.push(poly([A, B, Cc], '#f2e7b8', C.ink, 4));
  o.push(poly([B, B2, C2, Cc], '#e9dca4', C.ink, 4));
  o.push(hid([...A, ...A2]), hid([...A2, ...B2]), hid([...A2, ...C2]));
  [A, B, Cc, B2, C2].forEach((p) => o.push(circ(p[0], p[1], 5, C.tealDark, C.ink, 2)));
  o.push(circ(A2[0], A2[1], 5, '#fff', C.muted, 2));
}
// square-based pyramid
{
  o.push(panelBox(460, 'Square-based pyramid'));
  const F1 = [530, 390], F2 = [670, 390], d = [60, -40];
  const B1 = [F1[0] + d[0], F1[1] + d[1]], B2 = [F2[0] + d[0], F2[1] + d[1]];
  const centre = [(F1[0] + B2[0]) / 2, (F1[1] + B2[1]) / 2], apex = [centre[0], centre[1] - 125];
  o.push(poly([F1, F2, apex], '#f2e7b8', C.ink, 4));
  o.push(poly([F2, B2, apex], '#e9dca4', C.ink, 4));
  o.push(hid([...F1, ...B1]), hid([...B1, ...B2]), hid([...B1, ...apex]));
  [F1, F2, B2, apex].forEach((p) => o.push(circ(p[0], p[1], 5, C.tealDark, C.ink, 2)));
  o.push(circ(B1[0], B1[1], 5, '#fff', C.muted, 2));
}
o.push(t(207, 415, '5 faces, 9 edges, 6 vertices', { size: 19, weight: 700, anchor: 'middle' }));
o.push(t(667, 415, '5 faces, 8 edges, 5 vertices', { size: 19, weight: 700, anchor: 'middle' }));
o.push(box(25, 445, 415, 90, [['Prism, n-sided cross-section', { weight: 700 }], 'n + 2 faces,  3n edges,  2n vertices'], { size: 19, fill: '#ffffff' }));
o.push(box(460, 445, 415, 90, [['Pyramid, n-sided base', { weight: 700 }], 'n + 1 faces,  2n edges,  n + 1 vertices'], { size: 19, fill: '#ffffff' }));
o.push(box(25, 550, 850, 56, ['Check for solids with flat faces only: faces + vertices − edges = 2'], { size: 20, weight: 700, fill: '#eef3f2', edge: C.tealDark }));
export const figures = [{
  name: '01-faces-edges-vertices', after: '## What makes each solid what it is',
  svg: make('3d', 635, 'Counting faces, edges and vertices', o, 'Dashed edges are hidden'),
  alt: 'A triangular prism with 5 faces, 9 edges and 6 vertices, and a square-based pyramid with 5 faces, 8 edges and 5 vertices; hidden edges are dashed. For a prism with an n-sided cross-section there are n + 2 faces, 3n edges and 2n vertices. For a pyramid with an n-sided base there are n + 1 faces, 2n edges and n + 1 vertices. For solids with flat faces only, faces plus vertices minus edges equals 2.',
  caption: 'Counting formulae: prism n + 2, 3n, 2n; pyramid n + 1, 2n, n + 1 (faces, edges, vertices). Faces + vertices − edges = 2 for flat-faced solids.',
}];
