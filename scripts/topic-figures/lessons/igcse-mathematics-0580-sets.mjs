// Cambridge IGCSE Mathematics 0580 sets: the notes' counting example n(E) = 40, n(A) = 23, n(B) = 18, n(A u B)' = 6, so n(A n B) = 7.
import { C, S, fig, t, circle, rect, halo, steps, ck } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'igcse-mathematics-0580-sets';
export const needles = ['n(A) = 23', 'n(B) = 18', '= 7'];
const nE = 40, nA = 23, nB = 18, nOut = 6;
const nU = nE - nOut; ck(nU, 34);
const both = nA + nB - nU; ck(both, 7);
const aOnly = nA - both, bOnly = nB - both; ck(aOnly, 16); ck(bOnly, 11);
ck(aOnly + both + bOnly + nOut, nE);
const cx1 = 200, cx2 = 340, cy = 255, r = 105;
const o = [];
o.push(rect(40, 100, 440, 290, '#ffffff', C.ink, 3, 10));
o.push(t(58, 132, 'ℰ', { size: 24, weight: 700 }));
o.push(`<circle cx="${cx1}" cy="${cy}" r="${r}" fill="rgba(181,211,207,0.55)" stroke="${C.tealDark}" stroke-width="4"/>`);
o.push(`<circle cx="${cx2}" cy="${cy}" r="${r}" fill="rgba(243,217,200,0.6)" stroke="${C.rust}" stroke-width="4"/>`);
o.push(halo(cx1 - 80, cy - r - 10, 'A', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(halo(cx2 + 80, cy - r - 10, 'B', { size: 22, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(t(cx1 - 52, cy + 10, String(aOnly), { size: 28, weight: 700, anchor: 'middle' }));
o.push(t((cx1 + cx2) / 2, cy + 10, String(both), { size: 28, weight: 700, anchor: 'middle' }));
o.push(t(cx2 + 52, cy + 10, String(bOnly), { size: 28, weight: 700, anchor: 'middle' }));
o.push(t(440, 372, String(nOut), { size: 28, weight: 700, anchor: 'middle' }));
o.push(steps(510, 120, 370, 'n(ℰ) = 40', [
  ['n(A) = 23, n(B) = 18', {}],
  ['n(A ∪ B)′ = 6', {}],
  ['n(A ∪ B) = 40 − 6 = 34', { size: 18 }],
  ['n(A ∩ B) = 23 + 18 − 34 = 7', { weight: 700, fill: C.rust, size: 18 }],
  ['A only 16, B only 11', { size: 17, fill: C.muted }],
], { size: 20 }).svg);
export const figures = [fig('01-two-set-count', '### Counting with a Venn diagram',
  S(420, 'Counting with a two-set Venn diagram', o.join('\n')),
  'A Venn diagram with two overlapping circles A and B inside a rectangle for the universal set. The regions hold 16 in A only, 7 in the overlap, 11 in B only and 6 outside both circles, adding to 40.',
  'With n(ℰ) = 40, n(A) = 23, n(B) = 18 and n(A ∪ B)′ = 6: n(A ∪ B) = 34, so n(A ∩ B) = 23 + 18 − 34 = 7.')];
