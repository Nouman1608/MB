// Cambridge 9700 15.1: cholinergic synapse in six steps (from the revision notes).
import { rowsFig, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-control-and-coordination-in-mammals-cambridge';
export const figures = [
  fig('01-cholinergic-synapse-steps', '## The cholinergic synapse',
    rowsFig('Cholinergic synapse in six steps', [
      { head: '1. Arrival', text: 'Action potential arrives at the presynaptic knob.' },
      { head: '2. Calcium in', text: 'Voltage-gated Ca²⁺ channels open; Ca²⁺ diffuses in.' },
      { head: '3. Release', text: 'Vesicles fuse with the membrane; ACh released by exocytosis.' },
      { head: '4. Binding', text: 'ACh diffuses across the cleft and binds to receptors on the postsynaptic membrane.' },
      { head: '5. Depolarisation', text: 'Na⁺ channels open; postsynaptic membrane depolarised.' },
      { head: '6. Removal', text: 'Acetylcholinesterase hydrolyses ACh; choline recycled into the knob.' },
    ], { per: 3 }),
    'Six boxes in order show a cholinergic synapse: an action potential arrives at the presynaptic knob; voltage-gated calcium channels open and calcium diffuses in; vesicles fuse with the membrane and acetylcholine is released by exocytosis; ACh diffuses across the cleft and binds to receptors on the postsynaptic membrane; sodium channels open and the postsynaptic membrane is depolarised; acetylcholinesterase hydrolyses ACh and choline is recycled into the knob.',
    'Transmission at a cholinergic synapse, step by step.'),
];
