// Composition: f(x) = x - 4, g(y) = 3y, input 10 (notes: "Composition").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, cell, arr, ctext } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-functional-programming-paradigm';
const f = (x) => x - 4, g = (y) => 3 * y;
assert.equal(g(f(10)), 18); assert.equal(f(g(10)), 26); assert.equal(f(10), 6); assert.equal(g(10), 30);
const row = (y, head, k1, l1, mid, k2, l2, end) => {
  let s = t(40, y - 40, head, { size: 20, weight: 700, fill: C.tealDark });
  s += cell(40, y, 130, 70, '10', { size: 22, weight: 700, fill: C.tealLight, edge: C.tealDark });
  s += arr(170, y + 35, 370, y + 35, { color: C.tealDark, marker: 'ahT' }) + ctext(270, y + 6, [k1, l1], { size: 16, weight: 700 });
  s += cell(370, y, 130, 70, String(mid), { size: 22, weight: 700, fill: C.cream, edge: C.olive });
  s += arr(500, y + 35, 700, y + 35, { color: C.rust, marker: 'ahR' }) + ctext(600, y + 6, [k2, l2], { size: 16, weight: 700 });
  s += cell(700, y, 160, 70, String(end), { size: 22, weight: 700, fill: C.tealLight, edge: C.tealDark });
  return s;
};
let b = ctext(450, 125, 'f(x) = x − 4 and g(y) = 3y, input 10', { size: 19, fill: C.muted });
b += row(220, 'g(f(10)): f runs first, then g', 'f', 'f(10) = 6', 6, 'g', 'g(6) = 18', 18);
b += row(390, 'f(g(10)): g runs first, then f', 'g', 'g(10) = 30', 30, 'f', 'f(30) = 26', 26);
b += ctext(450, 520, 'The results differ (18 and 26), so the order of composition matters.', { size: 20, weight: 700 });
b += t(40, 560, 'Key: teal arrow = first function applied; rust arrow = second function applied.', { size: 16, fill: C.muted });
export const figures = [{
  name: '01-composition-order',
  after: '### Worked example 1: arithmetic',
  svg: svg(W, 590, 'Composition: order matters', b),
  alt: 'With f(x) = x minus 4 and g(y) = 3y and input 10: g after f gives f(10) = 6 then g(6) = 18; f after g gives g(10) = 30 then f(30) = 26. The results differ, so order matters.',
  caption: '(g ∘ f)(10) = 18 but (f ∘ g)(10) = 26: the function written on the right runs first, so order matters.',
}];
