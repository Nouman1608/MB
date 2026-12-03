// Cambridge 9700 19.1.8: PCR steps and copy number (from the revision notes).
import { rowsFig, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-principles-of-genetic-technology';
export const figures = [
  fig('01-pcr-three-steps', '## PCR in more depth (19.1.8)',
    rowsFig('PCR: three steps in each cycle', [
      { head: '1. Denature', text: 'About 95 °C: hydrogen bonds break; the strands separate.' },
      { head: '2. Anneal', text: 'About 55–65 °C: two primers bind to the ends of the target.' },
      { head: '3. Extend', text: 'About 72 °C: Taq polymerase adds nucleotides from the primers.' },
    ], { per: 3, sub: 'Repeated for many cycles',
      foot: 'Copies after n cycles = starting number × 2ⁿ (maximum). Example: 3 copies, 12 cycles: 3 × 4096 = 12 288.' }),
    'Three boxes in order show one PCR cycle: denature at about 95 degrees Celsius, where hydrogen bonds break and the strands separate; anneal at about 55 to 65 degrees Celsius, where two primers bind to the ends of the target; extend at about 72 degrees Celsius, where Taq polymerase adds nucleotides from the primers. The cycle is repeated. The maximum number of copies after n cycles is the starting number multiplied by 2 to the power n; for 3 copies and 12 cycles this is 3 times 4096, which is 12288.',
    'Each PCR cycle denatures, anneals and extends, doubling the target DNA at most.'),
];
