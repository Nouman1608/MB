import { C, svg, T, code, lbox, ctext, bitRow, bitW, table, arrow, elbow } from '../oxfordaqa-igcse-cs-helpers.mjs';

export const slug = 'oxfordaqa-igcse-computer-science-9210-binary-arithmetic';
export const figures = [];

const ltext = (x, y, lines, anchor) => lines.map((l, i) => T(x, y + i * 24, l[0], { size: 17, anchor, ...(l[1] || {}) })).join('');
const b8 = (n) => { const s = n.toString(2).padStart(8, '0'); return s.slice(0, 4) + ' ' + s.slice(4); };

// 01 Logical shifts: 5 <-> 40 using a shift of 3
{
  const start = 5, n = 3;
  const left = (start << n) & 255; // 40
  const right = left >> n;          // 5
  if (left !== 40 || right !== 5) throw new Error('shift check');
  const w = bitW(b8(start));
  const x0 = (900 - w) / 2;
  let b = '';
  b += T(x0 - 20, 168, 'Start', { size: 17, weight: 700, anchor: 'end', fill: C.muted });
  b += bitRow(x0, 140, b8(start), {}).s;
  b += code(x0 + w + 22, 172, '= 5', { size: 22, weight: 700 });
  b += T(x0 - 20, 368, 'Result', { size: 17, weight: 700, anchor: 'end', fill: C.muted });
  b += bitRow(x0, 340, b8(left), { hl: [5, 6, 7] }).s;
  b += code(x0 + w + 22, 372, '= 40', { size: 22, weight: 700 });
  // left shift arrow (down) on the left, right shift arrow (up) on the right
  b += arrow(110, 200, 110, 330, { w: 4, marker: 'ahT', color: C.tealDark });
  b += ltext(134, 262, [['Left shift by 3', { weight: 700, fill: C.tealDark }], ['× 2 to the power 3', {}], ['= × 8', {}]], 'start');
  b += arrow(790, 330, 790, 200, { w: 4, marker: 'ahO', color: C.olive });
  b += ltext(766, 262, [['Right shift by 3', { weight: 700, fill: C.olive }], ['÷ 2 to the power 3', {}], ['= ÷ 8 (whole part)', {}]], 'end');
  b += lbox(30, 420, 840, 84, [
    ['Empty places are filled with 0. Bits shifted off the end are lost.', { weight: 700 }],
    ['5 shifted left by 3 gives 40 (5 × 8). 40 shifted right by 3 gives 5 (40 ÷ 8).', { fill: C.muted }],
  ], { size: 18, fill: '#ffffff' });
  b += T(450, 540, 'The three shaded cells are the zeros that entered on the right.', { size: 16, anchor: 'middle', fill: C.muted });
  figures.push({
    name: '01-logical-shifts',
    svg: svg(900, 568, 'Logical binary shifts', b),
    alt: 'The 8-bit pattern 0000 0101 (5) shifted left by 3 places becomes 0010 1000 (40), which is 5 times 8; three zeros enter on the right. Shifting 0010 1000 right by 3 places gives 0000 0101 again, which is 40 divided by 8. Empty places are filled with 0 and bits shifted off the end are lost.',
    caption: 'A left shift by n multiplies by 2 to the power n; a right shift by n divides by 2 to the power n and keeps the whole-number part.',
    after: '## Binary shifts',
  });
}
