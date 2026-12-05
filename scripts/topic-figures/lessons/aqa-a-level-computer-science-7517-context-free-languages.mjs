// BNF derivation of 407 (revision notes 4.4.3). Rules and derivation lines are copied from the notes.
import { C, svg, t, panel, ctext, arr, W } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-context-free-languages';
export const keys = ['<number> ::= <digit> | <digit><number>', '407'];
const MONO = "'DejaVu Sans Mono', 'Courier New', monospace";
const mono = (x, y, s, size = 20, fill = C.ink, weight = 400, anchor = 'start') => `<text x="${x}" y="${y}" font-family="${MONO}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${s}</text>`;
const lt = (s) => s.replace(/</g, '&lt;');
const steps = ['<number>', '<digit><number>', '4 <number>', '4 <digit><number>', '4 0 <number>', '4 0 <digit>', '4 0 7'];
let b = '';
b += panel(30, 108, 320, 190);
b += t(54, 144, 'Production rules', { size: 20, weight: 700 });
b += mono(54, 190, lt('<number> ::='), 17, C.ink, 700);
b += mono(70, 216, lt('<digit>'), 17);
b += mono(70, 242, lt('| <digit><number>'), 17);
b += mono(54, 280, lt('<digit> ::= 0 | 1 | ... | 9'), 17, C.ink, 700);
b += panel(380, 108, 490, 490);
b += t(410, 144, 'Derivation of 407', { size: 20, weight: 700 });
steps.forEach((s, i) => {
  const y = 160 + i * 64;
  const last = i === steps.length - 1;
  b += `<rect x="520" y="${y}" width="230" height="36" rx="8" fill="${last ? C.cream : '#ffffff'}" stroke="${last ? C.olive : C.ink}" stroke-width="2.5"/>`;
  b += mono(635, y + 25, lt(s), 19, C.ink, 700, 'middle');
  if (!last) b += arr(635, y + 38, 635, y + 62, { w: 3 });
});
b += ctext(190, 350, ['Replace non-terminals', 'until only terminals', 'are left'], { size: 17, fill: C.muted });
export const figures = [{
  name: '01-bnf-derivation-407',
  after: '### Worked example 1: checking a string',
  svg: svg(W, 630, 'Deriving 407 from BNF rules', b),
  alt: 'BNF rules: number is defined as a digit, or a digit followed by a number; digit is 0 to 9. The derivation of 407 runs: number; digit number; 4 number; 4 digit number; 4 0 number; 4 0 digit; 4 0 7.',
  caption: 'Deriving the number 407: each step replaces a non-terminal until only terminals are left.',
}];
