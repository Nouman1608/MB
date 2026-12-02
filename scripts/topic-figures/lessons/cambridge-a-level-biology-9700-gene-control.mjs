// Cambridge 9700 16.3: the lac operon with lactose absent and present (from the revision notes' two-column table).
import { twoColFig } from '../cambridge-a-bio-extra.mjs';
import { C, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-gene-control';
export const figures = [
  fig('01-lac-operon-two-states', '## The lac operon in detail',
    twoColFig('The lac operon: lactose absent and present', [
      { head: 'Lactose absent', fill: '#f6e3d4', edge: C.rust, steps: [
        'Repressor binds to the operator.',
        'RNA polymerase is blocked.',
        'No transcription of lacZ, lacY and lacA.',
        'No enzymes made.',
      ] },
      { head: 'Lactose present', fill: C.tealLight, edge: C.tealDark, steps: [
        'Lactose binds to the repressor.',
        'The repressor changes shape and leaves the operator.',
        'RNA polymerase transcribes all three genes as one mRNA.',
        'Enzymes made; lactose taken up and hydrolysed.',
      ] },
    ], { foot: 'When lactose runs out, the repressor rebinds and transcription stops.' }),
    'Two columns of four steps each. Lactose absent: the repressor binds to the operator; RNA polymerase is blocked; there is no transcription of lacZ, lacY and lacA; no enzymes are made. Lactose present: lactose binds to the repressor; the repressor changes shape and leaves the operator; RNA polymerase transcribes all three genes as one mRNA; enzymes are made and lactose is taken up and hydrolysed. When lactose runs out the repressor rebinds and transcription stops.',
    'The lac operon is switched off without lactose and on when lactose is present.'),
];
