// AQA A-level Biology 7402 3.8.4: in vivo amplification of a gene using transformed host cells (from the notes' six steps).
import { C, svg, t, arrow } from '../style.mjs';
import { card, numB, footer, W } from '../aqa-a-bio-helpers.mjs';

export const slug = 'aqa-a-level-biology-7402-gene-technologies';

function fig() {
  const steps = [
    'Add a promoter and terminator to the fragment',
    'Cut the plasmid with the same restriction endonuclease, so the sticky ends are complementary',
    'Mix; ligase joins the fragment into the plasmid',
    'Transform host cells with the recombinant plasmid',
    'Use marker genes to identify transformed cells',
    'Culture them: the plasmid is copied each division, and the gene can be expressed to make the protein',
  ];
  const pos = [[40, 130], [330, 130], [620, 130], [620, 330], [330, 330], [40, 330]];
  let b = '';
  pos.forEach(([x, y], i) => {
    const c = card(x, y, 240, (i + 1) + '. ' + steps[i], { size: 18, minH: 150, fill: i === 5 ? C.tealLight : '#ffffff', edge: i === 5 ? C.tealDark : C.panelEdge });
    b += c.svg;
  });
  b += arrow(284, 205, 326, 205, { w: 3.5 }) + arrow(574, 205, 616, 205, { w: 3.5 });
  b += arrow(740, 284, 740, 326, { w: 3.5 });
  b += arrow(614, 405, 574, 405, { w: 3.5 }) + arrow(324, 405, 284, 405, { w: 3.5 });
  const f = footer(510, [
    'If the wanted gene is inserted inside a marker gene, that marker stops working, so cells with a recombinant plasmid can be told apart from cells with an empty plasmid.',
    ['PCR (in vitro) is the alternative: copies = starting number × 2ⁿ.', { fill: C.tealDark, weight: 700 }],
  ]);
  b += f.svg;
  return svg(W, Math.round(510 + f.h + 30), 'Amplifying a gene in vivo with host cells', b);
}

export const figures = [
  { name: '01-in-vivo-amplification', after: '## In vitro or in vivo amplification?', svg: fig(),
    alt: 'Six numbered boxes in two rows following the order of the process: add a promoter and terminator to the fragment; cut the plasmid with the same restriction endonuclease so the sticky ends are complementary; mix and let ligase join the fragment into the plasmid; transform host cells with the recombinant plasmid; use marker genes to identify transformed cells; culture them so the plasmid is copied each division and the gene can be expressed to make the protein. A note explains how a marker gene interrupted by the inserted gene separates recombinant from empty plasmids, and that PCR is the in vitro alternative.',
    caption: 'In vivo amplification: the recombinant plasmid is copied each time the host cell divides.' },
];
