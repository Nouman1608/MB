import { C, svg, tx, rect, textPanel } from './_o-level-cs-2210-helpers.mjs';

export const slug = 'cambridge-o-level-computer-science-2210-data-storage-and-compression';
export const figures = [];

{
  const units = [
    ['bit', '1 binary', 'digit'],
    ['nibble', '4', 'bits'],
    ['byte', '8', 'bits'],
    ['KiB', '1024', 'bytes'],
    ['MiB', '1024', 'KiB'],
    ['GiB', '1024', 'MiB'],
    ['TiB', '1024', 'GiB'],
    ['PiB', '1024', 'TiB'],
    ['EiB', '1024', 'PiB'],
  ];
  let b = '';
  const bw = 88, gap = 8, x0 = 22, base = 360;
  units.forEach(([name, l1, l2], i) => {
    const h = 50 + i * 21, x = x0 + i * (bw + gap), y = base - h;
    b += rect(x, y, bw, h, { fill: i < 3 ? C.cream : C.tealLight, edge: i < 3 ? C.olive : C.tealDark, rx: 8 });
    b += tx(x + bw / 2, y + 32, name, { size: 20, weight: 700, anchor: 'middle' });
    b += tx(x + bw / 2, base + 26, l1, { size: 16, anchor: 'middle', weight: 600 });
    b += tx(x + bw / 2, base + 46, l2, { size: 16, anchor: 'middle', weight: 600 });
  });
  b += tx(450, 112, 'Each unit contains the amount shown under it', { size: 18, anchor: 'middle', fill: C.muted });
  const p = textPanel(30, 430, 840, [
    ['Use 1024, never 1000.   Up a unit: divide.   Down a unit: multiply.   Bits to bytes: divide by 8.', { weight: 700 }],
  ], { size: 18 });
  b += p.svg;
  figures.push({
    name: '01-storage-unit-ladder',
    svg: svg(900, 430 + p.height + 30, 'Data storage units', b),
    alt: 'A rising staircase of storage units. A bit is 1 binary digit, a nibble is 4 bits, a byte is 8 bits, and then each of the kibibyte, mebibyte, gibibyte, tebibyte, pebibyte and exbibyte contains 1024 of the unit before it. Rules: use 1024, divide to go up a unit, multiply to go down, and divide bits by 8 to get bytes.',
    caption: 'Storage units: 8 bits in a byte, then 1024 of the previous unit each time.',
    after: '## Part 1: measuring data storage',
  });
}
