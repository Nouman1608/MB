import { C, svg, T, lbox, box, arrow } from '../oxfordaqa-igcse-cs-helpers.mjs';

export const slug = 'oxfordaqa-igcse-computer-science-9210-units-of-information';
export const figures = [];

// 01 The conversion ladder and bits/bytes
{
  const units = [['B', 'byte', '1'], ['kB', 'kilobyte', '1,000 B'], ['MB', 'megabyte', '1,000 kB'], ['GB', 'gigabyte', '1,000 MB'], ['TB', 'terabyte', '1,000 GB']];
  const w = 148, gap = 25, x0 = 30, y = 200;
  // check worked examples
  if (3.5 * 1000 !== 3500 || 6000 / 8 !== 750 || 12 * 1000 * 8 !== 96000) throw new Error('units');
  let b = '';
  b += T(450, 120, 'Each unit is 1,000 times the one before', { size: 19, weight: 700, anchor: 'middle' });
  units.forEach(([s, n, v], i) => {
    const x = x0 + i * (w + gap);
    b += box(x, y, w, 110, { fill: i % 2 ? C.tealLight : C.cream, edge: i % 2 ? C.tealDark : C.olive });
    b += T(x + w / 2, y + 48, s, { size: 34, weight: 700, anchor: 'middle' });
    b += T(x + w / 2, y + 76, n, { size: 15, anchor: 'middle', fill: C.muted });
    b += T(x + w / 2, y + 98, v, { size: 14.5, weight: 700, anchor: 'middle' });
  });
  // arrows above (up the ladder: divide) and below (down: multiply)
  b += arrow(x0 + 4 * (w + gap) + w, 166, x0, 166, { w: 4, marker: 'ahO', color: C.olive });
  b += T(450, 152, 'Down the ladder (to a smaller unit): multiply by 1,000 for each step', { size: 16, weight: 700, anchor: 'middle', fill: C.olive });
  b += arrow(x0, 344, x0 + 4 * (w + gap) + w, 344, { w: 4, marker: 'ahT', color: C.tealDark });
  b += T(450, 378, 'Up the ladder (to a bigger unit): divide by 1,000 for each step', { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark });
  // bits and bytes
  b += box(30, 412, 400, 96, { fill: '#ffffff' });
  b += T(230, 444, 'Bytes to bits: × 8', { size: 20, weight: 700, anchor: 'middle', fill: C.olive });
  b += T(230, 476, 'b = bit,  B = byte (8 bits)', { size: 16, anchor: 'middle', fill: C.muted });
  b += box(470, 412, 400, 96, { fill: '#ffffff' });
  b += T(670, 444, 'Bits to bytes: ÷ 8', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += T(670, 476, 'a bit is a single 0 or 1', { size: 16, anchor: 'middle', fill: C.muted });
  b += lbox(30, 530, 840, 126, [
    ['Worked examples', { weight: 700 }],
    ['3.5 MB to kB: one step down, 3.5 × 1,000 = 3,500 kB', { size: 17 }],
    ['6,000 bits to bytes: 6,000 ÷ 8 = 750 B', { size: 17 }],
    ['12 kB to bits: 12 × 1,000 = 12,000 B, then 12,000 × 8 = 96,000 bits', { size: 17 }],
  ], { size: 17, lh: 28 });
  figures.push({
    name: '01-conversion-ladder',
    svg: svg(900, 686, 'The conversion ladder', b),
    alt: 'A ladder of units: byte (B), kilobyte (kB, 1,000 B), megabyte (MB, 1,000 kB), gigabyte (GB, 1,000 MB) and terabyte (TB, 1,000 GB). Going down to a smaller unit, multiply by 1,000 for each step; going up to a bigger unit, divide by 1,000 for each step. Bytes to bits is times 8 and bits to bytes is divided by 8. Examples: 3.5 MB is 3,500 kB; 6,000 bits is 750 B; 12 kB is 12,000 B, which is 96,000 bits.',
    caption: 'Each step on the ladder is a factor of 1,000; a byte is 8 bits.',
    after: '## Converting between units',
  });
}
