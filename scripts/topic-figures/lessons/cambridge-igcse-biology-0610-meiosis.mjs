// Cambridge IGCSE Biology 0610 17.3: chromosome numbers through the human life cycle.
import { C, eqrows, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'meiosis';
export const facts = ['46', '23', 'fertilisation', 'zygote', 'gamete'];
export const figures = [{
  name: '01-life-cycle-numbers', after: '### Worked example 2: a human life cycle',
  svg: eqrows('Chromosome numbers through the life cycle', 'Halving in meiosis and fusion at fertilisation keep the number constant', [
    { label: 'Sets of chromosomes', fill: C.cream, steps: [{ head: 'Body cell', body: '2 sets (diploid)', fill: C.tealLight }, { head: 'Gamete', body: '1 set (haploid)', fill: C.tealLight, arrow: 'meiosis' }, { head: 'Zygote', body: '2 sets (diploid)', fill: C.tealLight, arrow: 'fertilisation' }] },
    { label: 'Human chromosomes', fill: C.cream, steps: [{ head: 'Body cell', body: '46', fill: '#d9ead3' }, { head: 'Gamete', body: '23', fill: '#d9ead3', arrow: 'meiosis' }, { head: 'Zygote', body: '46', fill: '#d9ead3', arrow: 'fertilisation' }] },
  ], { W: 1000, labelW: 230, size: 20, gap: 120, rowGap: 30 }),
  alt: 'Two rows. In sets of chromosomes, a body cell has 2 sets (diploid); meiosis gives a gamete with 1 set (haploid); fertilisation gives a zygote with 2 sets (diploid). In human chromosomes, a body cell has 46; meiosis gives a gamete with 23; fertilisation gives a zygote with 46.',
  caption: 'Meiosis halves the chromosome number to make gametes; fertilisation restores it in the zygote.',
}];
