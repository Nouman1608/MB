// Cambridge 9700 15.2: auxin and acid growth in six links (from the revision notes).
import { rowsFig, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-control-and-coordination-in-plants-cambridge';
export const figures = [
  fig('01-auxin-acid-growth', '## Auxin and elongation growth',
    rowsFig('Auxin: acid growth in six links', [
      { head: '1. Movement', text: 'Auxin made in the growing tip moves to the zone of elongation.' },
      { head: '2. Receptor', text: 'Auxin binds to a receptor in the target cell.' },
      { head: '3. Proton pumps', text: 'H⁺-ATPases stimulated; H⁺ pumped from cytoplasm into the cell wall (ATP used).' },
      { head: '4. Expansins', text: 'Wall pH falls; expansins are activated.' },
      { head: '5. Loosening', text: 'Expansins loosen links between cellulose microfibrils.' },
      { head: '6. Elongation', text: 'Water enters by osmosis; turgor stretches the loosened wall; the cell elongates.', fill: '#dce9e7' },
    ], { per: 3 }),
    'Six boxes in order: auxin made in the growing tip moves to the zone of elongation; auxin binds to a receptor in the target cell; proton pumps (H+-ATPases) are stimulated and pump H+ from the cytoplasm into the cell wall using ATP; wall pH falls and expansins are activated; expansins loosen links between cellulose microfibrils; water enters by osmosis, turgor stretches the loosened wall and the cell elongates.',
    'Auxin triggers acid growth: H+ pumped into the wall activates expansins and the cell elongates.'),
];
