// Cambridge 9700 4.2.1: the six transport processes (from the revision notes' table).
import { gridFig, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-movement-into-and-out-of-cells';
export const figures = [
  fig('01-six-transport-processes', '## 4.2.1 What controls the rate of each process',
    gridFig('Six ways substances cross the membrane', ['Process', 'Gradient', 'Protein?', 'ATP?'], [
      ['Simple diffusion', 'Down', 'No', 'No'],
      ['Facilitated diffusion', 'Down', 'Channel or carrier', 'No'],
      ['Osmosis', 'Water: higher to lower water potential', 'Not required', 'No'],
      ['Active transport', 'Against', 'Carrier', 'Yes'],
      ['Endocytosis', 'Bulk in, in vesicles', 'No', 'Yes'],
      ['Exocytosis', 'Bulk out, vesicles fuse', 'No', 'Yes'],
    ], { colW: [220, 280, 200, 120], size: 18,
      foot: 'Facilitated diffusion is limited by the gradient and the number of proteins, so the rate levels off. Active transport is limited by the number of carriers and ATP supply from respiration.' }),
    'A table of six processes with gradient, protein and ATP. Simple diffusion: down the gradient, no protein, no ATP. Facilitated diffusion: down the gradient, channel or carrier protein, no ATP. Osmosis: water from higher to lower water potential, protein not required, no ATP. Active transport: against the gradient, carrier protein, uses ATP. Endocytosis: bulk in, in vesicles, no protein, uses ATP. Exocytosis: bulk out as vesicles fuse, no protein, uses ATP.',
    'Only active transport, endocytosis and exocytosis need ATP.'),
];
