// Cambridge 9700 14.2: ABA and stomatal closure in five steps (from the revision notes).
import { rowsFig, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-homeostasis-in-plants';
export const figures = [
  fig('01-aba-stomatal-closure', '## Closing in water stress: abscisic acid',
    rowsFig('ABA and stomatal closure in five steps', [
      { head: '1. Water stress', text: 'ABA is produced.' },
      { head: '2. Receptors', text: 'ABA binds to receptors on the guard cell surface membrane.' },
      { head: '3. Calcium', text: 'Ca²⁺ enters the cytoplasm from outside and from the vacuole; Ca²⁺ is the second messenger.' },
      { head: '4. Channels', text: 'Ion channels open: K⁺ and anions leave; proton pumps are inhibited.' },
      { head: '5. Closure', text: 'Water leaves by osmosis; guard cells flaccid; stoma closes; transpiration falls.', fill: '#dce9e7' },
    ], { per: 3 }),
    'Five boxes in order: water stress produces ABA; ABA binds to receptors on the guard cell surface membrane; calcium ions enter the cytoplasm from outside and from the vacuole and act as the second messenger; ion channels open so potassium ions and anions leave and proton pumps are inhibited; water leaves by osmosis, the guard cells become flaccid, the stoma closes and transpiration falls.',
    'ABA closes stomata through a calcium second messenger and loss of water from the guard cells.'),
];
