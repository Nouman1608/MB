// Cambridge 9700 6.1.4: replication in five steps (from the revision notes).
import { rowsFig, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-structure-of-nucleic-acids-and-replication-of-dna-cambridge';
export const figures = [
  fig('01-dna-replication-steps', '## 6.1.4 Semi-conservative replication',
    rowsFig('DNA replication in five steps', [
      { head: '1. Unwind', text: 'Hydrogen bonds break; strands separate; both are templates.' },
      { head: '2. Pair', text: 'Free DNA nucleotides pair with exposed complementary bases.' },
      { head: '3. Polymerase', text: 'DNA polymerase forms phosphodiester bonds between adjacent new nucleotides.' },
      { head: '4. Ligase', text: 'DNA ligase joins fragments of new DNA.' },
      { head: '5. Result', text: 'Two molecules, each with one old and one new strand.', fill: '#dce9e7' },
    ], { per: 3,
      foot: 'DNA polymerase adds only to the 3′ end, so each new strand is built 5′ to 3′. Leading strand: continuous. Lagging strand: short fragments joined by ligase.' }),
    'Five boxes in order: hydrogen bonds break and the strands separate, and both are templates; free DNA nucleotides pair with exposed complementary bases; DNA polymerase forms phosphodiester bonds between adjacent new nucleotides; DNA ligase joins fragments of new DNA; the result is two molecules, each with one old and one new strand. A note says DNA polymerase adds only to the 3-prime end so each new strand is built 5-prime to 3-prime; the leading strand is made continuously and the lagging strand in short fragments joined by ligase.',
    'Replication gives two DNA molecules, each with one old and one new strand.'),
];
