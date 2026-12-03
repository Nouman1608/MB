import { C, svg, T, code, lbox, box, arrow } from '../oxfordaqa-igcse-cs-helpers.mjs';

export const slug = 'oxfordaqa-igcse-computer-science-9210-representing-images';
export const figures = [];

// 01 Binary data to a 4 x 4 one-bit image (0 = white, 1 = black), and the size formula
{
  const data = '0110 1001 1001 0110';
  const flat = data.replace(/ /g, '');
  const W = 4, H = 4, D = 1;
  if (flat.length !== W * H * D) throw new Error('length');
  const rows = [0, 1, 2, 3].map((r) => flat.slice(r * W, r * W + W));
  let b = '';
  // left: bit rows
  b += T(190, 128, 'Data, four bits per row', { size: 18, weight: 700, anchor: 'middle' });
  rows.forEach((r, i) => {
    const y = 150 + i * 62;
    b += T(40, y + 36, `Row ${i + 1}`, { size: 16, fill: C.muted });
    [...r].forEach((bit, k) => {
      b += `<rect x="${110 + k * 50}" y="${y}" width="46" height="50" rx="6" fill="${bit === '1' ? C.cream : '#ffffff'}" stroke="${C.ink}" stroke-width="2"/>`;
      b += code(110 + k * 50 + 23, y + 34, bit, { size: 24, weight: 700, anchor: 'middle' });
    });
  });
  b += arrow(330, 274, 440, 274, { w: 4 });
  b += T(385, 256, 'key', { size: 15, anchor: 'middle', fill: C.muted });
  // right: pixel grid
  b += T(640, 128, 'Image: 0 = white, 1 = black', { size: 18, weight: 700, anchor: 'middle' });
  const g = 62, gx = 640 - 2 * g;
  rows.forEach((r, i) => {
    [...r].forEach((bit, k) => {
      b += `<rect x="${gx + k * g}" y="${150 + i * g}" width="${g}" height="${g}" fill="${bit === '1' ? C.ink : '#ffffff'}" stroke="${C.rockDark}" stroke-width="2"/>`;
    });
  });
  b += lbox(30, 428, 840, 134, [
    ['The pixel values are stored in order, row by row, from the top left.', { weight: 700 }],
    ['The black pixels form a ring around a white centre.', { fill: C.muted }],
    ['Size in bits = W × H × D   (width × height × colour depth)', { weight: 700, fill: C.tealDark }],
    [`This image: 4 × 4 × 1 = ${W * H * D} bits`, { fill: C.muted }],
  ], { size: 17, lh: 30 });
  figures.push({
    name: '01-bitmap-from-bits',
    svg: svg(900, 592, 'Turning binary data into an image', b),
    alt: 'A 4 by 4 image with colour depth 1 bit, where 0 is white and 1 is black. The data 0110 1001 1001 0110 is split into four rows of four bits: 0110, 1001, 1001 and 0110. Colouring each pixel gives black pixels that form a ring around a white centre. The file size in bits is width times height times colour depth, which is 4 times 4 times 1, so 16 bits.',
    caption: 'Split the bits into rows of the image width, then colour each pixel using the key.',
    after: '## Converting binary data into an image',
  });
}
