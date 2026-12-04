// Derivation of the palindrome 11011 from the <pal> rule (notes: "BNF versus regular expressions").
import { C, svg, t } from '../style.mjs';
import { W, cell, ctext, arr } from '../_oxa-cs-helpers.mjs';
export const slug = 'oxfordaqa-a-level-computer-science-9645-backus-naur-form-syntax-diagrams';
// recompute the derivation
const rules = ['0', '1', '00', '11', '0<pal>0', '1<pal>1'];
let s = '<pal>';
const steps = [s];
s = s.replace('<pal>', '1<pal>1'); steps.push(s);
s = s.replace('<pal>', '1<pal>1'); steps.push(s);
s = s.replace('<pal>', '0'); steps.push(s);
if (steps.join('|') !== '<pal>|1<pal>1|11<pal>11|11011') throw new Error('derivation mismatch');
const isPal = (x) => x === [...x].reverse().join('');
if (!isPal('11011')) throw new Error('not palindrome');
let b = cell(150, 100, 600, 80, ['<pal> ::= 0 | 1 | 00 | 11 | 0<pal>0 | 1<pal>1', 'Terminals are plain characters; <pal> is a non-terminal'], { size: 20, weight: 700, fill: C.tealLight, edge: C.tealDark, sw: 3 });
const use = ['', 'use 1&lt;pal>1', 'use 1&lt;pal>1 again', 'use the base case 0'];
steps.forEach((st, i) => {
  const y = 230 + i * 100;
  b += cell(250, y, 400, 56, st, { size: 24, weight: 700, fill: i === 3 ? C.cream : '#ffffff', edge: i === 3 ? C.olive : C.ink, sw: 3 });
  b += t(250 - 40, y + 35, i === 0 ? 'start' : 'step ' + i, { size: 17, weight: 700, fill: C.muted, anchor: 'end' });
  if (i) b += t(472, y - 15, use[i], { size: 17, weight: 700, fill: C.rust });
  if (i) b += arr(450, y - 42, 450, y - 2, { color: C.rust, marker: 'ahR' });
});
b += ctext(450, 230 + 4 * 100 - 10, '11011 is valid: the outer 1s surround 101, whose outer 1s surround 0.', { size: 17, fill: C.muted });
export const figures = [{
  name: '01-palindrome-derivation',
  after: '## What BNF can do that regular expressions cannot',
  svg: svg(W, 660, 'Deriving the palindrome 11011', b),
  alt: 'The rule pal is defined as 0, 1, 00, 11, 0 pal 0 or 1 pal 1. Derivation: pal becomes 1 pal 1, then 11 pal 11, then using the base case 0 gives 11011. The outer 1s surround 101, whose outer 1s surround 0.',
  caption: 'Deriving the palindrome 11011 from the recursive rule: two uses of 1<pal>1, then the base case 0.',
}];
