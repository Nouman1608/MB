// OxfordAQA A-level Chemistry 9620 3.1.3.3 Metallic bonding: magnesium lattice with 2 delocalised electrons per ion.
import { C, t, tc, rect, circ, finish } from './_oxa-chem-g1-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-3-3';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 380, '#ffffff', C.panelEdge, 2.5, 14));
  const x0 = 150, y0 = 190, dx = 120, dy = 100, rr = 30;
  o.push(rect(100, 150, 520, 320, C.tealLight, C.tealDark, 2.5, 20).replace('/>', ' stroke-dasharray="8 6"/>'));
  const e = (x, y) => { o.push(circ(x, y, 9, C.blue, C.ink, 1.5)); o.push(tc(x, y + 5, '−', { size: 15, weight: 700, fill: '#ffffff' })); };
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    const x = x0 + c * dx, y = y0 + r * dy + 20;
    o.push(circ(x, y, rr, C.rust, C.ink, 2.5)); o.push(tc(x, y + 8, '2+', { size: 22, weight: 700, fill: '#ffffff' }));
    e(x + dx / 2, y - 16); e(x + dx / 2, y + 16);
  }
  o.push(rect(650, 170, 190, 150, '#ffffff', C.panelEdge, 2, 10));
  o.push(circ(682, 205, 16, C.rust, C.ink, 2)); o.push(t(710, 211, 'Mg²⁺ ion', { size: 15, weight: 700 }));
  o.push(circ(682, 250, 9, C.blue, C.ink, 1.5)); o.push(t(710, 256, 'delocalised', { size: 15, weight: 700 })); o.push(t(710, 276, 'electron', { size: 15, weight: 700 }));
  o.push(t(70, 140, 'Part of a magnesium lattice: 12 ions, 24 electrons', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(t(650, 360, '12 × (2+) = 24+', { size: 16 })); o.push(t(650, 384, '24 × (1−) = 24−', { size: 16 })); o.push(t(650, 408, 'Overall: neutral', { size: 16, weight: 700 }));
  return finish(o, 490, 'Metallic bonding in magnesium', ['Metallic bonding is the attraction between delocalised electrons and positive ions arranged in a lattice. Magnesium releases two electrons per atom, so the ratio is 2 electrons to each 2+ ion.']);
}
export const figures = [{ name: '01-magnesium-lattice', after: '### Drawing a metallic lattice', svg: fig(),
  alt: 'A lattice of twelve positive magnesium ions, each labelled 2+, arranged in three rows of four, with two delocalised electrons (minus signs) between each ion and its neighbour, 24 electrons in all. The total charge of 12 times 2+ equals 24+ and balances 24 electrons of 1-, so the structure is neutral.',
  caption: 'A magnesium lattice: 2+ ions in rows with two delocalised electrons per ion, so the charges balance.' }];
