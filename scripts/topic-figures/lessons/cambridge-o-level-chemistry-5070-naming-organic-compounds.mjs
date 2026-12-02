// Figure for Cambridge O Level Chemistry 5070, Naming organic compounds: stems, endings and the complete list.
import { C, t, tc, rect, arrow, box, tbl, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-naming-organic-compounds';
function fig() {
  const o = [];
  o.push(rect(50, 100, 800, 118, C.cream, C.olive, 3, 14));
  o.push(t(70, 132, 'Name = stem + position number + ending', { size: 19, weight: 700, fill: C.olive }));
  [['meth-', '1 C'], ['eth-', '2 C'], ['prop-', '3 C'], ['but-', '4 C']].forEach(([s, n], i) => box(o, 70 + i * 100, 148, 90, 56, [s, n], { fill: '#ffffff', edge: C.olive, size: 16 }));
  [['-ane', 'alkane'], ['-ene', 'alkene'], ['-ol', 'alcohol'], ['-oic acid', 'carboxylic acid']].forEach(([s, n], i) => box(o, 480 + i * 92, 148, 86, 56, n.includes(' ') ? [s, ...n.split(' ')] : [s, n], { fill: '#ffffff', edge: C.tealDark, size: 12.5 }));
  o.push(tc(470, 183, '+', { size: 26, weight: 700 }));
  const y = tbl(o, ['C', 'Alkane', 'Alkene', 'Alcohol', 'Acid'], [60, 140, 190, 230, 180], [
    ['1', 'methane', '—', 'methanol', 'methanoic acid'],
    ['2', 'ethane', 'ethene', 'ethanol', 'ethanoic acid'],
    ['3', 'propane', 'propene', 'propan-1-ol, propan-2-ol', 'propanoic acid'],
    ['4', 'butane', 'but-1-ene, but-2-ene', 'butan-1-ol, butan-2-ol', 'butanoic acid'],
  ], { x0: 50, y0: 240, size: 15.5 });
  return finish(o, y, 'Naming unbranched compounds up to four carbons', ['Count every carbon in the chain, including the –COOH carbon. Number from the end nearer the functional group and use the lowest number: butan-2-ol, never butan-3-ol. No number is needed for ethene, propene, methanol, ethanol or any carboxylic acid.']);
}
export const figures = [{
  name: '01-stems-endings-list', after: '## Every compound you must name', notesAfter: '## The complete list',
  check: ['propan-1-ol', 'but-2-ene', 'butanoic acid'], svg: fig(),
  alt: 'A name is built from a stem, a position number and an ending. Stems: meth- 1 carbon, eth- 2, prop- 3, but- 4. Endings: -ane alkane, -ene alkene, -ol alcohol, -oic acid carboxylic acid. Table of names by number of carbons: 1 carbon: methane, no alkene, methanol, methanoic acid. 2: ethane, ethene, ethanol, ethanoic acid. 3: propane, propene, propan-1-ol and propan-2-ol, propanoic acid. 4: butane, but-1-ene and but-2-ene, butan-1-ol and butan-2-ol, butanoic acid.',
  caption: 'Stems and endings, and the names of unbranched compounds with one to four carbons.' }];
