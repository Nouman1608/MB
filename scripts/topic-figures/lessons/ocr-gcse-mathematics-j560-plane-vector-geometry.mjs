// OCR GCSE Maths J560 9.03 Plane vector geometry: routes, AB = b - a, and the midpoint.
import { C, t, circ, make, box } from '../ocr-gcse-maths-j560-helpers.mjs';
import { arrow } from '../style.mjs';
export const slug = 'ocr-gcse-mathematics-j560-plane-vector-geometry';
const o = [];
const O = [150, 440], A = [330, 190], B = [740, 330];
const M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; // exact midpoint of AB
o.push(`<rect x="25" y="125" width="850" height="355" rx="14" fill="#ffffff" stroke="${C.panelEdge}" stroke-width="2.5"/>`);
o.push(arrow(...O, A[0] - 4, A[1] + 6, { color: C.tealDark, w: 5, marker: 'ahT' }));
o.push(arrow(...O, B[0] - 8, B[1] + 2, { color: C.tealDark, w: 5, marker: 'ahT' }));
o.push(arrow(A[0] + 6, A[1] + 2, B[0] - 8, B[1] - 2, { color: C.rust, w: 5, marker: 'ahR' }));
o.push(arrow(...O, M[0] - 6, M[1] + 3, { color: C.muted, w: 3, marker: 'ah', dash: '8 7' }));
o.push(circ(...M, 8, C.mustard));
o.push(t(212, 312, 'a', { size: 28, weight: 700, anchor: 'end', fill: C.tealDark }));
o.push(t(445, 440, 'b', { size: 28, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(t(438, 205, 'b − a', { size: 26, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(t(M[0] + 16, M[1] - 16, 'M = ½(a + b)  (Higher)', { size: 21, weight: 700, anchor: 'start' }));
o.push(t(O[0] - 14, O[1] + 24, 'O', { size: 24, weight: 700, anchor: 'end' }), t(A[0], A[1] - 16, 'A', { size: 24, weight: 700, anchor: 'middle' }), t(B[0] + 16, B[1] + 8, 'B', { size: 24, weight: 700 }));
o.push(t(60, 165, 'OA = a, OB = b', { size: 20, weight: 700, fill: C.tealDark }));
o.push(box(25, 500, 560, 62, [['AB = AO + OB = −a + b = b − a', { weight: 700 }]], { size: 23, fill: '#eef3f2' }));
o.push(box(600, 500, 275, 62, ['Against an arrow:', 'change the sign'], { size: 18, fill: '#f6e3d8', edge: C.rust }));
export const figures = [{
  name: '01-vector-routes', after: '## Routes through a diagram',
  svg: make('vec', 590, 'Routes with vectors', o),
  alt: 'A triangle OAB with OA equal to a and OB equal to b. The vector AB is b minus a, found by the route A to O to B: AB equals AO plus OB, which is minus a plus b. M, the midpoint of AB, is half of a plus b. Going against an arrow changes the sign.',
  caption: 'With OA = a and OB = b, the route A → O → B gives AB = −a + b = b − a. The midpoint of AB is ½(a + b).',
}];
