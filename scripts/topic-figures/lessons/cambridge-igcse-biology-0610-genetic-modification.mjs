// Cambridge IGCSE Biology 0610 21.3: the six steps for making a human protein in bacteria (Extended).
import { C, grid, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'genetic-modification';
export const facts = ['restriction enzymes', 'sticky ends', 'dna ligase', 'recombinant plasmid', 'multiply', 'express'];
export const figures = [{
  name: '01-six-steps', after: '## The six-step process (Extended only, 21.3.3)',
  svg: grid('Making a human protein in bacteria', 'Extended only: cut, cut the same, join with ligase, insert, multiply, express',
    ['Step', 'What happens', 'Key words'],
    [['(a)', 'Human gene cut out', 'Restriction enzymes, sticky ends'],
     ['(b)', 'Plasmid cut open', 'Same restriction enzymes, complementary sticky ends'],
     ['(c)', 'Gene joined into plasmid', 'DNA ligase, recombinant plasmid'],
     ['(d)', 'Plasmid put into bacteria', 'Recombinant plasmids inserted into bacteria'],
     ['(e)', 'Bacteria grow', 'Bacteria multiply'],
     ['(f)', 'Protein made', 'Bacteria express the human gene and make the human protein']],
    [90, 330, 480], { W: 960, size: 19 }),
  alt: 'A table of six steps. Step a: the human gene is cut out, using restriction enzymes that leave sticky ends. Step b: the plasmid is cut open with the same restriction enzymes, giving complementary sticky ends. Step c: the gene is joined into the plasmid using DNA ligase, making a recombinant plasmid. Step d: the recombinant plasmid is inserted into bacteria. Step e: the bacteria grow and multiply. Step f: the bacteria express the human gene and make the human protein.',
  caption: 'Six steps: cut out the gene, cut the plasmid, join with ligase, insert, multiply, express.',
}];
