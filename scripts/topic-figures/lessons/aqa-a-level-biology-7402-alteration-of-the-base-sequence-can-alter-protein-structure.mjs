// AQA A-level Biology 7402 3.8.1: the chain from a changed base to a changed protein (from the notes' "chain to write").
import { C, svg } from '../style.mjs';
import { chain, footer, W } from '../aqa-a-bio-helpers.mjs';

export const slug = 'aqa-a-level-biology-7402-alteration-of-the-base-sequence-can-alter-protein-structure';

function fig() {
  const items = [
    { text: 'Base sequence in DNA changes (a gene mutation)', fill: '#f3d9c8', edge: C.rust },
    'mRNA codon changes',
    'Different amino acid (or a stop codon)',
    'Primary structure changes',
    'Different R group forms different hydrogen bonds, ionic bonds or disulfide bridges',
    'Tertiary structure changes',
    'Active site (or binding site) changes shape',
    { text: 'Substrate no longer complementary: fewer or no enzyme-substrate complexes', fill: C.tealLight, edge: C.tealDark },
  ];
  const c = chain(items, { x: 110, w: 680, y: 100, gap: 26, size: 19 });
  const f = footer(c.y + 28, ['Use every arrow in a long answer. Each link is usually a marking point.']);
  return svg(W, Math.round(c.y + 28 + f.h + 30), 'From a changed base to a changed protein', c.svg + f.svg);
}

export const figures = [
  { name: '01-mutation-chain', after: '## From a changed base to a changed protein', svg: fig(),
    alt: 'Flow chart of eight boxes joined by downward arrows: the base sequence in DNA changes; the mRNA codon changes; a different amino acid or a stop codon; the primary structure changes; a different R group forms different hydrogen bonds, ionic bonds or disulfide bridges; the tertiary structure changes; the active site or binding site changes shape; the substrate is no longer complementary, so there are fewer or no enzyme-substrate complexes.',
    caption: 'The chain to write: each arrow is usually a marking point.' },
];
