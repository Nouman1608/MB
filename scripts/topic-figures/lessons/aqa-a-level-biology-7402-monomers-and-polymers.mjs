// AQA A-level Biology 7402 3.1.1: monomers, polymers, condensation and hydrolysis (from the notes' table and statements).
import { C, svg, t, arrow } from '../style.mjs';
import { card, footer, W } from '../aqa-a-bio-helpers.mjs';

export const slug = 'aqa-a-level-biology-7402-monomers-and-polymers';

function fig() {
  let b = '';
  [['Monomer', 125], ['Two joined', 345], ['Many joined', 565], ['Bond', 775]].forEach(([h, x]) => {
    b += t(x, 124, h, { size: 19, weight: 700, anchor: 'middle', fill: C.muted });
  });
  const rows = [
    ['Monosaccharide', 'Disaccharide', 'Polysaccharide', 'Glycosidic'],
    ['Amino acid', 'Dipeptide', 'Polypeptide', 'Peptide'],
    ['Nucleotide', 'Dinucleotide', 'Polynucleotide', 'Phosphodiester'],
  ];
  rows.forEach((r, i) => {
    const y = 142 + i * 80;
    b += card(40, y, 170, r[0], { size: 18, minH: 60, fill: C.cream, edge: C.olive }).svg;
    b += card(260, y, 170, r[1], { size: 18, minH: 60 }).svg;
    b += card(480, y, 170, r[2], { size: 18, minH: 60, fill: C.tealLight, edge: C.tealDark }).svg;
    b += arrow(214, y + 30, 256, y + 30, { w: 3.5 }) + arrow(434, y + 30, 476, y + 30, { w: 3.5 });
    b += t(775, y + 37, r[3], { size: 19, weight: 700, anchor: 'middle', fill: C.rust });
  });
  const C1 = card(40, 400, 400, ['A bond forms and a molecule of water is eliminated.', '–OH from one molecule and –H from the other leave as H₂O.', 'Total mass falls.'], { head: 'Condensation', fill: C.tealLight, edge: C.tealDark, size: 17, align: 'start' });
  const H1 = card(460, 400, 400, ['A bond breaks and a molecule of water is used.', 'H₂O splits; –OH and –H go back on to the two products.', 'Total mass rises.'], { head: 'Hydrolysis', fill: '#f3d9c8', edge: C.rust, size: 17, align: 'start' });
  const hh = Math.max(C1.h, H1.h);
  b += card(40, 400, 400, ['A bond forms and a molecule of water is eliminated.', '–OH from one molecule and –H from the other leave as H₂O.', 'Total mass falls.'], { head: 'Condensation', fill: C.tealLight, edge: C.tealDark, size: 17, align: 'start', minH: hh }).svg;
  b += card(460, 400, 400, ['A bond breaks and a molecule of water is used.', 'H₂O splits; –OH and –H go back on to the two products.', 'Total mass rises.'], { head: 'Hydrolysis', fill: '#f3d9c8', edge: C.rust, size: 17, align: 'start', minH: hh }).svg;
  const f = footer(400 + hh + 22, ['Learn both definitions word for word: each has two parts (the bond and the water).']);
  b += f.svg;
  return svg(W, Math.round(400 + hh + 22 + f.h + 30), 'Monomers, polymers, condensation and hydrolysis', b);
}

export const figures = [
  { name: '01-monomers-polymers', after: '## Three polymer families, one chemistry', svg: fig(),
    alt: 'A table of three monomer families. A monosaccharide joined to another is a disaccharide and many make a polysaccharide, joined by glycosidic bonds. Amino acids make a dipeptide and then a polypeptide, joined by peptide bonds. Nucleotides make a dinucleotide and then a polynucleotide, joined by phosphodiester bonds. Below, condensation forms a bond and eliminates a molecule of water, lowering total mass, whereas hydrolysis breaks a bond and uses a molecule of water, raising total mass.',
    caption: 'Condensation joins monomers and releases water; hydrolysis splits the bond and uses water.' },
];
