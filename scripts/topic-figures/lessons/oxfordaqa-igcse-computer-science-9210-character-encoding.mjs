import { C, svg, T, code, lbox, ctext, box, plainline } from '../oxfordaqa-igcse-cs-helpers.mjs';

export const slug = 'oxfordaqa-igcse-computer-science-9210-character-encoding';
export const figures = [];

// 01 ASCII number line with the groups to know, and sequence calculations
{
  const x0 = 60, W = 780, px = (c) => x0 + (c * W) / 128; // 128 codes 0..127
  const groups = [
    { name: 'Space', range: '32', a: 32, b: 32, fill: C.sand, edge: C.olive },
    { name: 'Digits 0 to 9', range: '48 to 57', a: 48, b: 57, fill: C.cream, edge: C.olive },
    { name: 'Capitals A to Z', range: '65 to 90', a: 65, b: 90, fill: C.teal, edge: C.tealDark },
    { name: 'Lower case a to z', range: '97 to 122', a: 97, b: 122, fill: C.tealLight, edge: C.tealDark },
  ];
  let b = '';
  b += T(450, 112, '7-bit ASCII: 2⁷ = 128 codes, numbered 0 to 127', { size: 20, weight: 700, anchor: 'middle' });
  b += `<rect x="${x0}" y="150" width="${W}" height="44" rx="6" fill="#ffffff" stroke="${C.ink}" stroke-width="2.5"/>`;
  groups.forEach((g) => {
    const w = Math.max(((g.b - g.a + 1) * W) / 128, 7);
    b += `<rect x="${px(g.a)}" y="150" width="${w}" height="44" fill="${g.fill}" stroke="${g.edge}" stroke-width="2"/>`;
  });
  b += T(x0, 222, '0', { size: 16, anchor: 'middle', fill: C.muted }) + T(x0 + W, 222, '127', { size: 16, anchor: 'middle', fill: C.muted });
  const lab = (g, cx, y) => plainline(cx, 196, cx, y - 20, C.muted, 1.5) + T(cx, y, g.name, { size: 17, weight: 700, anchor: 'middle' }) + T(cx, y + 22, g.range, { size: 17, anchor: 'middle', fill: C.muted });
  b += lab(groups[0], px(32.5), 262);
  b += lab(groups[1], px(52.5), 262).replace(/y1="196" x2="\d+(\.\d+)?" y2="242"/, (m) => m);
  b += lab(groups[2], px(78), 262);
  b += lab(groups[3], px(110), 262);
  b += T(450, 322, 'Codes in a group are consecutive: A 65, B 66, C 67 ...  and  a 97, b 98, c 99 ...', { size: 18, anchor: 'middle' });
  // calculation cards
  const cards = [
    { h: 'Letter G', m: '65 + 6', r: 71, n: '6 places after A' },
    { h: 'Digit character 7', m: '48 + 7', r: 55, n: '7 places after 0' },
    { h: 'Lower case m', m: '77 + 32', r: 109, n: 'capital M is 77' },
  ];
  cards.forEach((c, i) => {
    const x = 30 + i * 290, w = 270;
    b += box(x, 354, w, 120, { fill: '#ffffff' });
    b += T(x + w / 2, 386, c.h, { size: 18, weight: 700, anchor: 'middle' });
    b += T(x + w / 2, 428, `${c.m} = ${c.r}`, { size: 28, weight: 700, anchor: 'middle', fill: C.tealDark });
    b += T(x + w / 2, 458, c.n, { size: 16, anchor: 'middle', fill: C.muted });
  });
  b += lbox(30, 494, 840, 84, [
    ['A capital and its lower-case letter differ by 32 (A 65, a 97).', { weight: 700 }],
    ["The character '7' has code 55; the number 7 is stored as 0000 0111.", { fill: C.muted }],
  ], { size: 18 });
  const chk = { G: 'G'.charCodeAt(0), seven: '7'.charCodeAt(0), m: 'm'.charCodeAt(0), M: 'M'.charCodeAt(0), a: 'a'.charCodeAt(0), A: 'A'.charCodeAt(0) };
  if (chk.G !== 71 || chk.seven !== 55 || chk.m !== 109 || chk.M !== 77 || chk.a - chk.A !== 32 || (7).toString(2).padStart(8, '0') !== '00000111') throw new Error('ascii check');
  figures.push({
    name: '01-ascii-code-groups',
    svg: svg(900, 606, 'Codes in 7-bit ASCII', b),
    alt: 'A number line from 0 to 127 marks the ASCII groups to know: space is 32, digits 0 to 9 are 48 to 57, capitals A to Z are 65 to 90 and lower case a to z are 97 to 122. Examples of working out a code in a sequence: G is 65 plus 6 which is 71, the digit character 7 is 48 plus 7 which is 55, and m is 77 plus 32 which is 109. The character 7 has code 55 while the number 7 is stored as 0000 0111.',
    caption: 'The groups to know in 7-bit ASCII; one known code in a group gives every other code in it.',
    after: '## 7-bit ASCII',
  });
}
