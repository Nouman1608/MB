import { C, svg, t } from '../style.mjs';
import { tm, tc, W } from './_cambridge-igcse-cs-helpers.mjs';

export const slug = 'cambridge-igcse-computer-science-0478-methods-of-error-detection';

// Seven data bits 1100101 contain four 1s.
const data = [1, 1, 0, 0, 1, 0, 1];
const cs = 54, x0 = 250;
function row(y, label, sub, parity, total, parityFill) {
  let s = t(30, y + 26, label, { size: 20, weight: 700 });
  if (sub) s += t(30, y + 48, sub, { size: 15, fill: C.muted });
  const bits = parity === null ? data : [parity, ...data];
  bits.forEach((v, i) => {
    const isP = parity !== null && i === 0;
    const x = x0 + (parity === null ? i + 1 : i) * cs;
    s += `<rect x="${x}" y="${y}" width="${cs - 4}" height="50" rx="8" fill="${isP ? parityFill : v ? C.cream : '#ffffff'}" stroke="${isP ? C.rust : C.ink}" stroke-width="${isP ? 3.5 : 2}"/>`;
    s += tm(x + (cs - 4) / 2, y + 34, String(v), { size: 26, anchor: 'middle', weight: v ? 700 : 400 });
  });
  s += t(x0 + 8 * cs + 14, y + 22, total[0], { size: 17, weight: 700 });
  s += t(x0 + 8 * cs + 14, y + 44, total[1], { size: 15, fill: C.muted });
  return s;
}
let b = '';
b += row(160, 'Data', '', null, ['four 1s', ''], '#fff');
b += row(250, 'Even parity', 'total number of 1s is even', 0, ['four 1s: even', 'parity bit 0'], '#f6d9cc');
b += row(340, 'Odd parity', 'total number of 1s is odd', 1, ['five 1s: odd', 'parity bit 1'], '#f6d9cc');
b += tm(x0 + 4 * 0 + 8, 470, '01100101  even parity', { size: 20 });
b += tm(x0 + 4 * 0 + 8, 500, '11100101  odd parity', { size: 20 });
b += t(30, 470, 'Sent as', { size: 18, weight: 700 });
b += t(30, 575, 'The receiver counts the 1s. A wrong total means an error.', { size: 18, weight: 700, fill: C.tealDark });
b += t(30, 603, 'Two flipped bits are not detected, and a parity check does not show which bit is wrong.', { size: 17, fill: C.rust });

export const figures = [{
  name: '01-parity-bit',
  after: '## Parity checks',
  svg: svg(W, 650, 'A parity bit in action', b, 'Seven data bits: 1100101'),
  alt: 'The seven data bits 1100101 contain four 1s. With even parity the parity bit is 0, giving 01100101, which has four 1s. With odd parity the parity bit is 1, giving 11100101, which has five 1s. The receiver counts the 1s and a wrong total means an error. Two flipped bits are not detected and the check does not show which bit is wrong.',
  caption: 'Parity check: the parity bit makes the total number of 1s even or odd, and the receiver counts them.',
}];
