// Cambridge 9700 17.3.3: allopatric speciation chain (from the revision notes).
import { rowsFig, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-evolution';
export const figures = [
  fig('01-allopatric-speciation', '## Speciation (17.3.3)',
    rowsFig('Allopatric speciation: geographical separation', [
      { head: '1. Barrier', text: 'Geographical barrier (river, sea, mountains, habitat fragmentation).' },
      { head: '2. No gene flow', text: 'The separated populations no longer exchange alleles.' },
      { head: '3. Mutation', text: 'Different mutations occur in each population.' },
      { head: '4. Selection', text: 'Different conditions give different selection pressures, so different alleles are selected.' },
      { head: '5. Genetic drift', text: 'Genetic drift acts, especially in small populations.' },
      { head: '6. New species', text: 'After many generations the populations cannot interbreed to produce fertile offspring.', fill: '#dce9e7' },
    ], { per: 3, foot: 'Sympatric speciation (same area): reduced gene flow through ecological or behavioural differences, then the same chain.' }),
    'Six boxes in order show allopatric speciation: a geographical barrier such as a river, sea, mountains or habitat fragmentation; no gene flow; different mutations in each population; different conditions giving different selection pressures so different alleles are selected; genetic drift, especially in small populations; after many generations the populations cannot interbreed to produce fertile offspring, so they are new species. A note says sympatric speciation in the same area begins with reduced gene flow through ecological or behavioural differences and then follows the same chain.',
    'Allopatric speciation: a barrier stops gene flow and the populations diverge into new species.'),
];
