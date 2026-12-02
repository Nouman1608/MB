// Cambridge 9700 19.3: resistance by natural selection (from the revision notes).
import { rowsFig, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-genetically-modified-organisms-in-agriculture-cambridge';
export const figures = [
  fig('01-resistance-by-natural-selection', '## Insect resistance in cotton',
    rowsFig('Resistance by natural selection: weeds or insects', [
      { head: '1. Variation', text: 'A few weeds (or insects) carry an allele giving resistance, from random mutation.' },
      { head: '2. Selection pressure', text: 'Repeated herbicide spraying (or Bt toxin).' },
      { head: '3. Survival', text: 'Susceptible individuals die; resistant ones survive.' },
      { head: '4. Reproduction', text: 'Survivors reproduce and pass on the resistance allele.' },
      { head: '5. Resistant population', text: 'Allele frequency rises over generations; the population becomes resistant.', fill: '#dce9e7' },
    ], { per: 3,
      foot: 'Refuge logic: susceptible insects from refuges mate with resistant survivors, so offspring are mostly heterozygous or susceptible and the resistance allele stays rare.' }),
    'Five boxes in order: variation, where a few weeds or insects carry a resistance allele from random mutation; selection pressure from repeated herbicide spraying or Bt toxin; susceptible individuals die and resistant ones survive; survivors reproduce and pass on the resistance allele; allele frequency rises over generations and the population becomes resistant. A note explains refuges: susceptible insects from refuges mate with resistant survivors, so offspring are mostly heterozygous or susceptible and the resistance allele stays rare.',
    'Repeated spraying or Bt toxin selects for resistance; refuges keep the resistance allele rare.'),
];
