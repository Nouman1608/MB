// Nested number sets N within Z within Q within R, with the notes' examples (revision notes 4.5.1).
import { C, svg, t, ctext, W } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-number-systems';
export const keys = ['√2', 'π', '−9', '0.75'];

const cx = 290, cy = 365;
let b = `<rect x="30" y="108" width="840" height="490" rx="14" fill="#ffffff" stroke="${C.panelEdge}" stroke-width="2.5"/>`;
b += t(54, 142, 'ℝ  real numbers', { size: 21, weight: 700 });
const ell = (rx, ry, fill) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${C.ink}" stroke-width="2.5"/>`;
b += ell(250, 215, '#d6dff0') + ell(180, 140, C.cream) + ell(110, 80, C.tealLight);
b += ctext(cx, cy - 8, 'ℕ natural', { size: 20, weight: 700 }) + ctext(cx, cy + 22, '0, 7, 400', { size: 17 });
b += ctext(cx, cy - 100, 'ℤ integers: −9', { size: 19, weight: 700 });
b += ctext(cx, cy - 188, 'ℚ rational', { size: 19, weight: 700 }) + ctext(cx, cy - 164, '3/4, −2/5, 0.75', { size: 17 });
b += ctext(700, cy - 10, 'Irrational', { size: 22, weight: 700, fill: C.rust });
b += ctext(700, cy + 22, '√2, π', { size: 22 });
b += ctext(700, cy + 56, 'in ℝ but not in ℚ', { size: 16, fill: C.muted });
b += ctext(W / 2, 632, 'ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ. Every real number is either rational or irrational.', { size: 18, fill: C.muted });
export const figures = [{
  name: '01-nested-number-sets',
  after: '## Why this matters in computer science',
  svg: svg(W, 660, 'How the number sets nest', b),
  alt: 'Nested sets inside the real numbers. The natural numbers, for example 0, 7 and 400, sit inside the integers, which include for example minus 9, inside the rational numbers, for example 3/4, minus 2/5 and 0.75, inside the real numbers. The irrational numbers, for example the square root of 2 and pi, are real numbers outside the rationals.',
  caption: 'The natural numbers sit inside the integers, rationals and reals; irrational numbers are real but not rational.',
}];
