// Cambridge IGCSE Mathematics 0580 2.? equations: the notes' three ways to solve a quadratic (Extended).
import { C, S, fig, t, panel, box, line, conn, ck, fits } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-equations';
export const needles = ['Complete the square', 'Formula'];
const o = [];
o.push(box(450, 140, 560, 56, ['Rearrange to ax² + bx + c = 0 first'], { fill: C.cream, edge: C.olive, size: 21 }));
const cols = [
  { x: 40, head: 'Factorise', a: '(x − p)(x − q) = 0', b: 'x = p or x = q', fill: C.tealLight },
  { x: 330, head: 'Complete the square', a: '(x + h)² = k', b: 'x = −h ± √k', fill: C.tealLight },
  { x: 620, head: 'Formula', a: 'x = (−b ± √(b² − 4ac)) / 2a', b: '', fill: C.tealLight },
];
cols.forEach((c) => {
  o.push(conn([450, 168], [c.x + 120, 250], { r0: 0, r1: 0, col: C.muted, w: 2.5 }));
  o.push(panel(c.x, 250, 240, 200, c.fill, C.tealDark));
  o.push(t(c.x + 120, 286, fits(c.head, 20, 230, 700), { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
});
o.push(t(160, 350, '(x − p)(x − q) = 0', { size: 19, anchor: 'middle' }), t(160, 394, 'x = p or x = q', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(t(450, 350, '(x + h)² = k', { size: 19, anchor: 'middle' }), t(450, 394, 'x = −h ± √k', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(t(740, 340, 'x = (−b ± √(b² − 4ac))', { size: 17, anchor: 'middle' }), line(640, 354, 840, 354, C.ink, 2), t(740, 380, '2a', { size: 17, anchor: 'middle' }));
o.push(t(450, 500, 'Choose the formula whenever the question asks for answers to a number', { size: 17, anchor: 'middle', fill: C.muted }));
o.push(t(450, 524, 'of decimal places or significant figures.', { size: 17, anchor: 'middle', fill: C.muted }));
export const figures = [fig('01-quadratic-three-methods', '## Quadratic equations (Extended)',
  S(560, 'Three ways to solve a quadratic equation', o.join('\n')),
  'A diagram: first rearrange to a x squared plus b x plus c equals 0, then choose one of three methods. Factorise gives (x − p)(x − q) = 0 so x = p or x = q. Complete the square gives (x + h) squared = k so x = −h ± root k. The formula gives x = (−b ± root of b squared − 4ac) over 2a.',
  'Quadratic equations (Extended): rearrange to ax² + bx + c = 0, then factorise, complete the square, or use the formula x = (−b ± √(b² − 4ac)) / 2a.')];
