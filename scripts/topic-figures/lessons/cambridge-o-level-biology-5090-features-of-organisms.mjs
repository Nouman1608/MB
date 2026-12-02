// Cambridge O Level Biology 5090 1.1: key features of the five kingdoms (lesson and notes agree).
import { C, fork, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'features-of-organisms';
export const figures = [{
  name: '01-five-kingdoms', after: '## The five kingdoms',
  svg: fork('The five kingdoms', 'Viruses are not placed in any of the five kingdoms',
    { head: 'Organisms', body: 'Sorted by cell type, number of cells and how they feed', fill: C.cream },
    [
      { head: 'Animal', fill: C.tealLight, body: ['Many cells, nucleus', 'No cell wall', 'No chlorophyll', 'Take in food'] },
      { head: 'Plant', fill: C.tealLight, body: ['Many cells, nucleus', 'Cellulose cell wall', 'Chloroplasts with chlorophyll', 'Photosynthesise'] },
      { head: 'Fungus', fill: C.tealLight, body: ['Nucleus', 'Wall not cellulose (chitin)', 'No chlorophyll', 'Digest food outside the body and absorb it'] },
      { head: 'Prokaryote', fill: C.tealLight, body: ['Single cell, no nucleus', 'Circular DNA', 'Cell wall not cellulose', 'Bacteria'] },
      { head: 'Protoctist', fill: C.tealLight, body: ['Mostly single-celled', 'Nucleus present', 'For example <tspan font-style="italic">Amoeba</tspan> and <tspan font-style="italic">Chlorella</tspan>'] },
    ], { W: 1300, size: 17, gap: 20, srcW: 560 }),
  alt: 'A box labelled organisms, sorted by cell type, number of cells and how they feed, has five arrows to the five kingdoms. Animal: many cells with a nucleus, no cell wall, no chlorophyll, take in food. Plant: many cells with a nucleus, cellulose cell wall, chloroplasts with chlorophyll, photosynthesise. Fungus: nucleus, wall not cellulose (chitin), no chlorophyll, digest food outside the body and absorb it. Prokaryote: single cell with no nucleus, circular DNA, cell wall not cellulose, bacteria. Protoctist: mostly single-celled with a nucleus, for example Amoeba and Chlorella. Viruses are not placed in any kingdom.',
  caption: 'Cell type, number of cells and feeding method sort organisms into five kingdoms.',
}];
