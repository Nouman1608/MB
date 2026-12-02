// Stems, endings and the Core names (0620 11.2).
import { C, t, rect, band, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-naming-organic-compounds';
function fig() {
  const o = [];
  band(o, 40, 110, 400, 'Stem: how many carbons', C.tealDark, { size: 19, h: 42 });
  band(o, 460, 110, 400, 'Ending: which series', C.rust, { size: 19, h: 42 });
  const stems = [['meth-', '1 carbon'], ['eth-', '2 carbons'], ['prop-', '3 carbons'], ['but-', '4 carbons']];
  const ends = [['-ane', 'alkane'], ['-ene', 'alkene'], ['-ol', 'alcohol'], ['-oic acid', 'carboxylic acid']];
  stems.forEach(([a, b], i) => {
    const y = 162 + i * 56;
    o.push(rect(40, y, 400, 48, i % 2 ? '#ffffff' : C.tealLight, C.panelEdge, 2, 8));
    o.push(t(60, y + 33, a, { size: 24, weight: 700, fill: C.tealDark }));
    o.push(t(180, y + 33, b, { size: 19 }));
    if (i >= 2) o.push(t(420, y + 31, 'Extended', { size: 15, weight: 700, anchor: 'end', fill: C.olive }));
    o.push(rect(460, y, 400, 48, i % 2 ? '#ffffff' : '#f3d9c8', C.panelEdge, 2, 8));
    o.push(t(480, y + 33, ends[i][0], { size: 24, weight: 700, fill: C.rust }));
    o.push(t(640, y + 33, ends[i][1], { size: 19 }));
  });
  o.push(t(450, 412, 'The stem counts all the carbons in the chain, including the –COOH carbon in acids.', { size: 16, anchor: 'middle', fill: C.muted }));
  o.push(t(450, 460, 'Core names and formulae', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const names = [['methane', 'CH₄', 'alkane'], ['ethane', 'C₂H₆', 'alkane'], ['ethene', 'C₂H₄', 'alkene'], ['ethanol', 'C₂H₅OH', 'alcohol'], ['ethanoic acid', 'CH₃COOH', 'carboxylic acid']];
  names.forEach(([n, f, ty], i) => {
    const x = 40 + i * 166;
    o.push(rect(x, 480, 156, 112, '#ffffff', C.tealDark, 2.5, 12));
    o.push(t(x + 78, 514, n, { size: 17, weight: 700, anchor: 'middle' }));
    o.push(t(x + 78, 548, f, { size: 21, anchor: 'middle', fill: C.tealDark }));
    o.push(t(x + 78, 576, ty, { size: 15, anchor: 'middle', fill: C.muted }));
  });
  return done(o, 622, 'Naming organic compounds');
}
export const figures = [{
  name: '01-stems-endings-and-core-names', after: '## The naming method', svg: fig(),
  alt: 'Stems give the number of carbons: meth is 1, eth is 2, prop is 3, but is 4. Endings give the series: -ane alkane, -ene alkene, -ol alcohol, -oic acid carboxylic acid. The Core names are methane CH4 alkane, ethane C2H6 alkane, ethene C2H4 alkene, ethanol C2H5OH alcohol and ethanoic acid CH3COOH carboxylic acid.',
  caption: 'Stem plus ending gives the name; the five Core compounds with their formulae.' }];
