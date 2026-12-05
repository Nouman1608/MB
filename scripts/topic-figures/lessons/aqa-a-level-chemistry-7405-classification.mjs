// Figure for AQA A-level Chemistry 7405, Classification: s, p, d, f blocks and widths.
import { C, t, tc, rect, finish } from './_aqa-chem-c01-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-classification';
function fig() {
  const o = [];
  const cw = 38, x0 = 60, y = 150, h = 70;
  const blocks = [['s', 2, '#f4e3cf', C.rust, 'Groups 1 and 2'], ['d', 10, '#dce9e7', C.tealDark, 'Middle of the table'], ['p', 6, '#e8effb', C.blue, 'Groups 3(13) to 0(18)']];
  let x = x0;
  for (const [b, n, f, e, loc] of blocks) {
    for (let i = 0; i < n; i++) o.push(rect(x + i * cw, y, cw, h, f, e, 2, 0));
    o.push(rect(x + (n * cw) / 2 - (n === 2 ? 18 : 48), y + 20, n === 2 ? 36 : 96, 36, '#ffffff', e, 2, 8)); o.push(tc(x + (n * cw) / 2, y + 46, n === 2 ? b : b + ' block', { size: 20, weight: 700, fill: e }));
    o.push(tc(x + (n * cw) / 2, y - 14, `${n} wide`, { size: 16, weight: 700 }));
    o.push(tc(x + (n * cw) / 2, y + h + 26, loc, { size: 15, fill: C.muted }));
    x += n * cw + 6;
  }
  const fy = 300, fx = 450 - (14 * cw) / 2;
  for (let i = 0; i < 14; i++) o.push(rect(fx + i * cw, fy, cw, 56, '#f2e7b8', C.olive, 2, 0));
  o.push(rect(402, fy + 10, 96, 36, '#ffffff', C.olive, 2, 8)); o.push(tc(450, fy + 36, 'f block', { size: 20, weight: 700, fill: C.olive }));
  o.push(tc(450, fy - 14, '14 wide', { size: 16, weight: 700 }));
  o.push(tc(450, fy + 82, 'Rows set below the table', { size: 15, fill: C.muted }));
  o.push(rect(50, 420, 800, 190, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 452, 'The block is the sub-level the last electron enters', { size: 18, weight: 700, fill: C.tealDark }));
  const rows = [['Sodium (Z = 11)', '3s', 's'], ['Chlorine (Z = 17)', '3p', 'p'], ['Iron (Z = 26)', '3d', 'd'], ['Gallium (Z = 31)', '4p', 'p'], ['Barium (Z = 56)', '6s', 's']];
  rows.forEach((r, i) => { const col = i % 3, row = Math.floor(i / 3); const xx = 70 + col * 260, yy = 490 + row * 50; o.push(t(xx, yy, r[0], { size: 16, weight: 700 })); o.push(t(xx, yy + 22, `last electron enters ${r[1]}: ${r[2]} block`, { size: 15 })); });
  o.push(t(70, 590, 'Width = twice the number of orbitals: s 1, p 3, d 5, f 7.', { size: 15, fill: C.muted }));
  return finish(o, 610, 'The four blocks of the Periodic Table', ['Gallium is p-block even though 3d is full, because its last electron enters 4p. Iron is d-block even though its outer shell contains 4s². Widths are the number of elements a block holds in a row.']);
}
export const figures = [{ name: '01-periodic-blocks', after: '## The four blocks', svg: fig(),
  alt: 'Schematic of the four blocks. The s block is 2 columns wide (Groups 1 and 2), the d block 10 wide (middle of the table), the p block 6 wide (Groups 3(13) to 0(18)) and the f block 14 wide, set below the table. Examples: sodium 3s is s-block, chlorine 3p is p-block, iron 3d is d-block, gallium 4p is p-block, barium 6s is s-block.',
  caption: 'Blocks: s (2 wide), d (10), p (6) and f (14, below the table). The block is where the last electron enters.' }];
