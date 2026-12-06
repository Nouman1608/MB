// Figure for OxfordAQA A-level Chemistry 9620, 3.2.1.1 Classification: s, p, d, f blocks with widths and notes examples.
import { C, t, tc, rect, finish, pn } from './_oxa-chem-g3-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-2-1-1';
function fig() {
  const o = [];
  const cw = 38, y = 150, h = 70;
  const blocks = [['s', 2, '#f4e3cf', C.rust, 'Groups 1 and 2 (and He)'], ['d', 10, '#dce9e7', C.tealDark, 'Between Groups 2 and 3'], ['p', 6, '#e8effb', C.blue, 'Groups 3 to 0 (not He)']];
  let x = 60;
  for (const [b, n, f, e, loc] of blocks) {
    for (let i = 0; i < n; i++) o.push(rect(x + i * cw, y, cw, h, f, e, 2, 0));
    o.push(rect(x + (n * cw) / 2 - (n === 2 ? 18 : 48), y + 20, n === 2 ? 36 : 96, 36, '#ffffff', e, 2, 8));
    o.push(tc(x + (n * cw) / 2, y + 46, n === 2 ? b : b + ' block', { size: 20, weight: 700, fill: e }));
    o.push(tc(x + (n * cw) / 2, y - 14, `${n} columns`, { size: 16, weight: 700 }));
    o.push(tc(x + (n * cw) / 2, y + h + 26, loc, { size: 14, fill: C.muted }));
    x += n * cw + 6;
  }
  const fy = 300, fx = 450 - (14 * cw) / 2;
  for (let i = 0; i < 14; i++) o.push(rect(fx + i * cw, fy, cw, 56, '#f2e7b8', C.olive, 2, 0));
  o.push(rect(402, fy + 10, 96, 36, '#ffffff', C.olive, 2, 8)); o.push(tc(450, fy + 36, 'f block', { size: 20, weight: 700, fill: C.olive }));
  o.push(tc(450, fy - 14, '14 columns', { size: 16, weight: 700 }));
  o.push(tc(450, fy + 82, 'Lanthanide and actinide rows', { size: 15, fill: C.muted }));
  pn(o, 50, 420, 800, 200, 'The block is the sub-shell being filled at that position');
  const rows = [['Li (Z = 3)', '2s', 's'], ['F (Z = 9)', '2p', 'p'], ['V (Z = 23)', '3d', 'd'], ['Zn (Z = 30)', '3d', 'd'], ['Br (Z = 35)', '4p', 'p']];
  rows.forEach((r, i) => { const col = i % 3, row = Math.floor(i / 3); const xx = 70 + col * 260, yy = 490 + row * 60; o.push(t(xx, yy, r[0], { size: 16, weight: 700 })); o.push(t(xx, yy + 24, `filling ${r[1]}: ${r[2]} block`, { size: 15 })); });
  o.push(t(70, 605, 'Sub-shells hold 2, 6, 10 and 14 electrons (s, p, d, f).', { size: 15, fill: C.muted }));
  return finish(o, 630, 'The four blocks of the Periodic Table', ['Bromine has ten 3d electrons but is p block: the sub-shell being filled at its position is 4p. Zinc is d block, though not a transition metal in this specification.']);
}
export const figures = [{ name: '01-periodic-blocks', after: '## Why the blocks have the widths they do', svg: fig(),
  alt: 'Schematic of the four blocks. The s block is 2 columns wide (Groups 1 and 2, and helium), the d block 10 columns (between Groups 2 and 3), the p block 6 columns (Groups 3 to 0 except helium) and the f block 14 columns (lanthanide and actinide rows). Examples: Li fills 2s so is s block; F fills 2p so is p block; V and Zn fill 3d so are d block; Br fills 4p so is p block.',
  caption: 'Blocks: s (2 columns), d (10), p (6) and f (14). The block is the sub-shell being filled.' }];
