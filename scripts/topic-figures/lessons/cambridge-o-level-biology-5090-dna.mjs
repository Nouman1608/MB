// Cambridge O Level Biology 5090 5.x: from gene to function (steps common to lesson and notes).
import { C, stack, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'dna';
export const figures = [{
  name: '01-gene-to-function', after: '### Bases, amino acids and shapes',
  svg: stack('From gene to function', 'DNA controls the cell by controlling which proteins it makes', [
    { head: 'Gene', body: 'A length of DNA with a sequence of bases', fill: C.cream },
    { head: 'Amino acid sequence', body: 'The sequence of bases determines the sequence of amino acids in the protein', fill: C.tealLight },
    { head: 'Protein shape', body: 'The amino acid sequence determines the shape of the protein', fill: C.tealLight },
    { head: 'Protein function', body: 'The shape determines how the protein works, for example the active site of an enzyme', fill: C.tealLight },
    { head: 'Cell activity', body: 'Proteins, including enzymes, control the activity of the cell', fill: '#d9ead3' },
  ], { boxW: 760, gap: 36 }),
  alt: 'Five boxes joined by downward arrows. A gene is a length of DNA with a sequence of bases. The sequence of bases determines the sequence of amino acids in the protein. The amino acid sequence determines the shape of the protein. The shape determines how the protein works, for example the active site of an enzyme. Proteins, including enzymes, control the activity of the cell.',
  caption: 'DNA controls cell function by controlling the production of proteins.',
}];
