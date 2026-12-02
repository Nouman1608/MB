// Cambridge O Level Biology 5090 16.2: making human insulin using bacteria (lesson and notes agree).
import { C, stack, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'genetic-modification';
export const figures = [{
  name: '01-insulin-steps', after: '### The steps (outline)',
  svg: stack('Making human insulin using bacteria', 'A gene is cut out, carried by a plasmid and put into bacteria', [
    { head: '1. Cut out the gene', body: 'The human insulin gene is cut out of human DNA', fill: C.cream },
    { head: '2. Cut open a plasmid', body: 'A bacterial plasmid is cut open', fill: C.tealLight },
    { head: '3. Insert the gene', body: 'The gene is inserted into the plasmid', fill: C.tealLight },
    { head: '4. Put into bacteria', body: 'The plasmid is put into bacteria', fill: C.tealLight },
    { head: '5. Grow', body: 'The bacteria are grown in a fermenter and reproduce rapidly', fill: C.tealLight },
    { head: '6. Extract', body: 'The insulin is extracted and purified', fill: '#d9ead3' },
  ], { boxW: 720, gap: 32 }),
  alt: 'Six boxes joined by downward arrows. One: the human insulin gene is cut out of human DNA. Two: a bacterial plasmid is cut open. Three: the gene is inserted into the plasmid. Four: the plasmid is put into bacteria. Five: the bacteria are grown in a fermenter and reproduce rapidly. Six: the insulin is extracted and purified.',
  caption: 'Bacteria carrying the human insulin gene make human insulin.',
}];
