import { C, svg, T, code, lbox, ctext, box, bitRow, bitW, arrow, plainline, path } from '../oxfordaqa-igcse-cs-helpers.mjs';

export const slug = 'oxfordaqa-igcse-computer-science-9210-converting-between-number-bases';
export const figures = [];

// 01 Binary -> hex by nibbles, with decimal check: 1110 1101 = ED = 237
{
  const bits = '11101101';
  const hexDigit = (n) => n.toString(16).toUpperCase();
  const hi = parseInt(bits.slice(0, 4), 2), lo = parseInt(bits.slice(4), 2);
  const dec = parseInt(bits, 2);
  if (hexDigit(hi) !== 'E' || hexDigit(lo) !== 'D' || dec !== 237 || hi * 16 + lo !== 237) throw new Error('hex check');
  const sp = '1110 1101';
  const w = bitW(sp), x0 = (900 - w) / 2;
  const cw = 44, gap = 14;
  const places = [128, 64, 32, 16, 8, 4, 2, 1];
  let b = '';
  // place values above each bit
  places.forEach((p, i) => { const cx = x0 + i * cw + (i >= 4 ? gap : 0) + cw / 2; b += T(cx, 150, String(p), { size: 17, weight: 700, anchor: 'middle', fill: C.muted }); });
  b += bitRow(x0, 165, sp).s;
  // nibble brackets
  const n1 = x0, n1w = 4 * cw, n2 = x0 + 4 * cw + gap, n2w = 4 * cw;
  const brace = (x, wd) => path(`M${x + 4},228 V240 H${x + wd - 4} V228`, { stroke: C.tealDark, w: 3 });
  b += brace(n1, n1w) + brace(n2, n2w);
  b += T(n1 + n1w / 2, 268, 'first nibble', { size: 16, anchor: 'middle', fill: C.muted });
  b += T(n2 + n2w / 2, 268, 'second nibble', { size: 16, anchor: 'middle', fill: C.muted });
  b += arrow(n1 + n1w / 2, 280, 250, 322, { w: 3.5 });
  b += arrow(n2 + n2w / 2, 280, 650, 322, { w: 3.5 });
  const cardW = 380;
  const card = (cx, bits4, val, expl, digit) => {
    const x = cx - cardW / 2;
    return box(x, 328, cardW, 160, { fill: '#ffffff' }) +
      T(cx, 362, `${bits4} is ${expl}`, { size: 19, weight: 700, anchor: 'middle' }) +
      T(cx, 398, `= ${val} in decimal`, { size: 19, anchor: 'middle' }) +
      T(cx, 448, `= ${digit}`, { size: 36, weight: 700, anchor: 'middle', fill: C.tealDark }) +
      T(cx, 470, 'in hexadecimal', { size: 15, anchor: 'middle', fill: C.muted });
  };
  b += card(250, '1110', hi, '8 + 4 + 2', hexDigit(hi));
  b += card(650, '1101', lo, '8 + 4 + 1', hexDigit(lo));
  b += T(450, 532, 'Answer: ED', { size: 28, weight: 700, anchor: 'middle' });
  b += lbox(30, 558, 840, 84, [
    ['Check in decimal: E = 14 and D = 13, so 14 × 16 + 13 = 237.', { weight: 700 }],
    ['Same value from the place values: 128 + 64 + 32 + 8 + 4 + 1 = 237.', { fill: C.muted }],
  ], { size: 18 });
  figures.push({
    name: '01-binary-to-hex-nibbles',
    svg: svg(900, 670, 'Binary to hex: one nibble at a time', b),
    alt: 'The byte 1110 1101 has its place values 128, 64, 32, 16, 8, 4, 2, 1 written above the bits. It is split into two nibbles. 1110 is 8 plus 4 plus 2, which is 14, hexadecimal E. 1101 is 8 plus 4 plus 1, which is 13, hexadecimal D. The answer is ED, and a decimal check gives 14 times 16 plus 13, which is 237, the same as 128 plus 64 plus 32 plus 8 plus 4 plus 1.',
    caption: 'Split a byte into two nibbles and convert each one; ED checks out as 237 in decimal.',
    after: '## Method 3: binary to hexadecimal',
  });
}
