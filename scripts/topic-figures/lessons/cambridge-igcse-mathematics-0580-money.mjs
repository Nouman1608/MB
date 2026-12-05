// Cambridge IGCSE Mathematics 0580 money: the notes' comparing two offers (12 cans, buy 4 get 2 free at $0.85 vs $0.80 each).
import { C, S, fig, t, panel, key, ck, near, steps } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-money';
export const needles = ['$0.85', '$9.60'];
const groups = 12 / 6, paid = groups * 4; ck(groups, 2); ck(paid, 8);
near(paid * 0.85, 6.8, 1e-9); near(12 * 0.8, 9.6, 1e-9); near(9.6 - 6.8, 2.8, 1e-9);
const o = [];
const can = (cx, cy, free) => `<circle cx="${cx}" cy="${cy}" r="21" fill="${free ? C.cream : C.teal}" stroke="${free ? C.olive : C.tealDark}" stroke-width="3"${free ? ' stroke-dasharray="6 5"' : ''}/>`;
o.push(panel(30, 110, 420, 360), panel(470, 110, 400, 360));
o.push(t(240, 150, 'Offer shop: $0.85 each, buy 4 get 2 free', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(t(670, 150, 'Other shop: $0.80 each, no offer', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
// offer shop: two groups of 6 (4 paid + 2 free)
for (let g = 0; g < 2; g++) {
  const y = 230 + g * 100;
  o.push(t(52, y - 36, `group ${g + 1}`, { size: 16, fill: C.muted }));
  for (let i = 0; i < 6; i++) o.push(can(78 + i * 60, y, i >= 4));
}
// other shop: 12 cans, all paid, two rows of 6
for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) o.push(can(515 + i * 60, 230 + r * 100, false));
o.push(t(240, 400, '12 cans = 2 groups of 6, pay for 8', { size: 18, anchor: 'middle' }));
o.push(t(240, 436, '8 × 0.85 = $6.80', { size: 24, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(t(670, 400, '12 cans, pay for all 12', { size: 18, anchor: 'middle' }));
o.push(t(670, 436, '12 × 0.80 = $9.60', { size: 24, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(key(60, 510, [[C.teal, 'paid for'], [C.cream, 'free']], { size: 17 }));
o.push(t(450, 566, 'The offer shop is cheaper by $2.80.', { size: 24, weight: 700, anchor: 'middle' }));
export const figures = [fig('01-comparing-offers', '### Worked example 2: comparing special offers (non-calculator)',
  S(610, 'Comparing two offers for 12 cans', o.join('\n')),
  'Two shops selling 12 cans. The offer shop sells cans at $0.85 each with buy 4 get 2 free: 12 cans are 2 groups of 6 with 4 paid and 2 free in each, so 8 are paid for, costing 8 × 0.85 = $6.80. The other shop charges $0.80 each, so 12 × 0.80 = $9.60. The offer shop is cheaper by $2.80.',
  'For 12 cans, the offer shop (buy 4, get 2 free at $0.85) costs 8 × 0.85 = $6.80; the other shop at $0.80 each costs 12 × 0.80 = $9.60. The offer shop is cheaper by $2.80.')];
