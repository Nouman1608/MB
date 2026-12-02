// Cambridge 9700 14.1: osmoregulation, two directions (from the revision notes' table).
import { twoColFig } from '../cambridge-a-bio-extra.mjs';
import { C, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-homeostasis-in-mammals';
export const figures = [
  fig('01-osmoregulation-adh', '## Osmoregulation and ADH',
    twoColFig('Osmoregulation: the ADH response', [
      { head: 'Blood water potential falls', fill: '#f6e3d4', edge: C.rust, steps: [
        'Osmoreceptors in the hypothalamus are stimulated.',
        'Posterior pituitary releases more ADH.',
        'Aquaporins are inserted into collecting duct membranes.',
        'More water is reabsorbed by osmosis.',
        'Small volume of concentrated urine.',
      ] },
      { head: 'Blood water potential rises', fill: C.tealLight, edge: C.tealDark, steps: [
        'Osmoreceptors are less stimulated.',
        'Less ADH is released.',
        'Aquaporins are removed into vesicles.',
        'Less water is reabsorbed.',
        'Large volume of dilute urine.',
      ] },
    ], { size: 17 }),
    'Two columns of five steps each. When blood water potential falls: osmoreceptors in the hypothalamus are stimulated; the posterior pituitary releases more ADH; aquaporins are inserted into collecting duct membranes; more water is reabsorbed by osmosis; a small volume of concentrated urine is produced. When blood water potential rises: osmoreceptors are less stimulated; less ADH is released; aquaporins are removed into vesicles; less water is reabsorbed; a large volume of dilute urine is produced.',
    'ADH adjusts water reabsorption in the collecting duct to match blood water potential.'),
];
