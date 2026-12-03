// OCR GCSE Maths J560 6.04 Algebraic inequalities: number-line conventions (symbolic end points a and b).
import { C, t, ln, circ, make, box } from '../ocr-gcse-maths-j560-helpers.mjs';
import { arrow } from '../style.mjs';
export const slug = 'ocr-gcse-mathematics-j560-algebraic-inequalities';
const A = 470, B = 650, X0 = 330, X1 = 860;
function row(y, label, kind) {
  const o = [t(60, y + 8, label, { size: 28, weight: 700, fill: C.tealDark }), ln(X0, y, X1, y, C.panelEdge, 3)];
  const tick = (x, s) => ln(x, y - 8, x, y + 8, C.ink, 3) + t(x, y + 40, s, { size: 22, weight: 700, anchor: 'middle' });
  if (kind === 1) { o.push(arrow(A, y, X1, y, { color: C.tealDark, w: 6, marker: 'ahT' }), tick(A, 'a'), circ(A, y, 11, C.bg, C.ink, 4)); }
  if (kind === 2) { o.push(arrow(B, y, X0, y, { color: C.tealDark, w: 6, marker: 'ahT' }), tick(B, 'b'), circ(B, y, 11, C.tealDark, C.ink, 4)); }
  if (kind === 3) { o.push(ln(A, y, B, y, C.tealDark, 7), tick(A, 'a'), tick(B, 'b'), circ(A, y, 11, C.bg, C.ink, 4), circ(B, y, 11, C.tealDark, C.ink, 4)); }
  return o.join('');
}
const o = [];
o.push(row(170, 'x > a', 1), row(290, 'x ≤ b', 2), row(410, 'a &lt; x ≤ b', 3));
o.push(circ(80, 500, 11, C.bg, C.ink, 4), t(104, 507, 'open circle: not included (&lt; or >)', { size: 20 }));
o.push(circ(80, 545, 11, C.tealDark, C.ink, 4), t(104, 552, 'filled circle: included (≤ or ≥)', { size: 20 }));
o.push(box(60, 590, 780, 70, ['Multiplying or dividing by a negative number reverses the sign.', ['Adding, subtracting, or multiplying by a positive number leaves it unchanged.', { size: 18, fill: C.muted }]], { size: 19, weight: 700, fill: '#eef3f2' }));
export const figures = [{
  name: '01-number-lines', after: '## Symbols and words',
  svg: make('ineq', 700, 'Inequalities on a number line', o, 'Open or filled circle, then an arrow'),
  alt: 'Three number lines. x > a has an open circle at a with an arrow to the right. x ≤ b has a filled circle at b with an arrow to the left. a < x ≤ b has an open circle at a, a filled circle at b and a line between.',
  caption: 'Open circle for < and >, filled circle for ≤ and ≥. Multiplying or dividing by a negative number reverses the sign.',
}];
