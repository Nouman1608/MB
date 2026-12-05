// Cambridge IGCSE Mathematics 0580 limits of accuracy: the notes' half-unit rule for 860 m to the nearest 10 m.
import { C, S, fig, t, numline, nlDot, line, steps, ck } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-limits-of-accuracy';
export const needles = ['860 m', '855'];
const value = 860, unit = 10, half = unit / 2; const LB = value - half, UB = value + half;
ck(LB, 855); ck(UB, 865);
const o = [];
o.push(t(450, 134, '860 m, to the nearest 10 m', { size: 24, weight: 700, anchor: 'middle', fill: C.tealDark }));
const nl = numline(80, 820, 290, 850, 870, 5, { size: 19 });
o.push(nl.svg);
o.push(`<line x1="${nl.X(LB)}" y1="290" x2="${nl.X(UB)}" y2="290" stroke="${C.rust}" stroke-width="8"/>`);
o.push(nlDot(nl.X(LB), 290, true), nlDot(nl.X(UB), 290, false));
o.push(`<path d="M${nl.X(860)},262 l-9,-20 h18 z" fill="${C.olive}" stroke="${C.ink}" stroke-width="2"/>`);
o.push(t(nl.X(860), 222, '860', { size: 21, weight: 700, anchor: 'middle', fill: C.olive }));
// half-unit brackets under the axis labels
const br = (x1, x2, y, s) => `<path d="M${x1},${y} v12 H${x2} v-12" fill="none" stroke="${C.tealDark}" stroke-width="3" stroke-linejoin="round"/>` + t((x1 + x2) / 2, y + 40, s, { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark });
o.push(br(nl.X(LB), nl.X(860) - 4, 350, '− 5'), br(nl.X(860) + 4, nl.X(UB), 350, '+ 5'));
o.push(steps(150, 440, 600, 'The half-unit rule', [
  ['LB = 860 − 5 = 855  (included: closed circle)', { size: 19 }],
  ['UB = 860 + 5 = 865  (not included: open circle)', { size: 19 }],
  ['Error interval: 855 ⩽ d &lt; 865', { size: 21, weight: 700, fill: C.rust }],
], { size: 20 }).svg);
export const figures = [fig('01-half-unit-rule', '## Core: finding the bounds of one value',
  S(640, 'Bounds of a rounded value', o.join('\n')),
  'A number line from 850 to 870 for a distance of 860 metres to the nearest 10 metres. A closed circle at 855 is the lower bound, an open circle at 865 is the upper bound, and the line between is the error interval 855 ≤ d < 865, each end 5 from 860.',
  '860 m to the nearest 10 m: half the unit is 5, so the lower bound is 855 (included) and the upper bound is 865 (not included): 855 ⩽ d < 865.')];
