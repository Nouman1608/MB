// Cambridge IGCSE Mathematics 0580 inequalities: the notes' number-line conventions, -2 < x <= 5 and -2x >= 8 -> x <= -4.
import { C, S, fig, t, numline, nlDot, line, key, ck, halo } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-inequalities';
export const needles = ['−2 < x ≤ 5', '-2x ≥ 8'];
ck(-8 / 2, -4); ck((-2 * -4) >= 8 ? 1 : 0, 1); ck((-2 * -5) >= 8 ? 1 : 0, 1); ck((-2 * -3) >= 8 ? 1 : 0, 0);
ck(-2 < 5 ? 1 : 0, 1);
const o = [];
// 1: double inequality
o.push(t(60, 140, 'Double inequality  −2 &lt; x ≤ 5', { size: 22, weight: 700, fill: C.tealDark }));
const a = numline(80, 820, 230, -4, 7, 1, { size: 17 });
o.push(a.svg);
o.push(`<line x1="${a.X(-2)}" y1="230" x2="${a.X(5)}" y2="230" stroke="${C.rust}" stroke-width="7"/>`);
o.push(nlDot(a.X(-2), 230, false), nlDot(a.X(5), 230, true));
o.push(t(a.X(-2), 190, 'open: −2 not included', { size: 16, anchor: 'middle' }), t(a.X(5), 190, 'closed: 5 included', { size: 16, anchor: 'middle' }));
// 2: reversing the sign
o.push(t(60, 340, 'Divide by a negative: reverse the sign.  −2x ≥ 8  gives  x ≤ −4', { size: 22, weight: 700, fill: C.tealDark }));
const b = numline(80, 820, 430, -7, 4, 1, { size: 17 });
o.push(b.svg);
o.push(`<line x1="${b.X(-7)}" y1="430" x2="${b.X(-4)}" y2="430" stroke="${C.rust}" stroke-width="7"/>`);
o.push(`<path d="M${b.X(-7) - 16},430 l14,-9 v18 z" fill="${C.rust}"/>`);
o.push(nlDot(b.X(-4), 430, true));
o.push(t(b.X(-4), 390, 'closed: −4 included', { size: 16, anchor: 'middle' }));
o.push(key(60, 540, [['#ffffff', 'open circle: strict (&lt; or &gt;)'], [C.rust, 'closed circle: inclusive (≤ or ≥)']], { size: 16 }));
export const figures = [fig('01-number-line-conventions', '## Reading and writing inequalities (Core and Extended)',
  S(580, 'Inequalities on a number line', o.join('\n')),
  'Two number lines. The first shows −2 < x ≤ 5 with an open circle at −2, a closed circle at 5 and the line between them. The second shows x ≤ −4, the result of dividing −2x ≥ 8 by −2 and reversing the sign, with a closed circle at −4 and an arrow to the left.',
  'Number-line conventions: an open circle for < or >, a closed circle for ≤ or ≥. Shown: −2 < x ≤ 5, and −2x ≥ 8 giving x ≤ −4 (the sign reverses when dividing by a negative).')];
