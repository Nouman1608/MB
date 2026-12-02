// Edexcel IGCSE Mathematics A (4MA1) 1.1: number lines for ordering and for a temperature difference (notes: -13 to 6 is 19; -11 < -3 < 0 < 2).
import { assert, C, svg, t, line, panel, arrow, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-integers';

assert.equal(6 - -13, 19);
const mn = (v) => (v < 0 ? '−' + -v : String(v));
const o = [];
function numberLine(top, head, lo, hi, step, marks, y, fs = 16) {
  o.push(panel(40, top, 820, 215));
  o.push(t(450, top + 38, head, { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const x0 = 80, x1 = 820;
  const X = (v) => x0 + 20 + ((v - lo) / (hi - lo)) * (x1 - x0 - 40);
  o.push(arrow(x0, y, x1, y, { color: C.ink, w: 3 }));
  for (let v = lo; v <= hi; v += step) { o.push(line(X(v), y - 7, X(v), y + 7, C.ink, 2.5)); o.push(t(X(v), y + 30, mn(v), { size: fs, anchor: 'middle', fill: C.muted })); }
  return X;
}
// line 1: temperature difference
let X = numberLine(110, 'From −13 °C to 6 °C: difference = larger − smaller', -15, 8, 1, null, 245, 12);
o.push(`<circle cx="${X(-13)}" cy="245" r="9" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/><circle cx="${X(6)}" cy="245" r="9" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`);
o.push(`<path d="M${X(-13)},228 C${X(-13)},170 ${X(6)},170 ${X(6)},228" fill="none" stroke="${C.rust}" stroke-width="3.5"/>`);
o.push(t((X(-13) + X(6)) / 2, 172, '6 − (−13) = 19 degrees', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
// line 2: ordering
X = numberLine(345, 'Numbers increase to the right: −11 &lt; −3 &lt; 0 &lt; 2', -12, 4, 1, null, 470);
for (const v of [-11, -3, 0, 2]) o.push(`<circle cx="${X(v)}" cy="470" r="9" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`, t(X(v), 440, mn(v), { size: 20, weight: 700, anchor: 'middle' }));
o.push(t(450, 594, 'The bigger the size of a negative number, the smaller the number: −20 is less than −2.', { size: 17, anchor: 'middle', fill: C.muted }));
export const figures = [fig('01-number-lines-negatives', '## Directed numbers in practical situations',
  svg(W, 625, 'Negative numbers on a number line', o.join('\n')),
  'Two number lines. The first shows −13 and 6 with the difference 6 − (−13) = 19 degrees marked between them. The second shows −11, −3, 0 and 2 in increasing order from left to right.',
  'On a number line numbers increase to the right: −11 < −3 < 0 < 2, and the difference from −13 °C to 6 °C is 6 − (−13) = 19 degrees.')];
