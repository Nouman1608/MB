// Cambridge O Level Biology 5090 3.1: osmosis in plant and animal cells (lesson and notes agree).
import { C, fork, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'diffusion-and-osmosis';
export const figures = [{
  name: '01-osmosis-cells', after: '## Osmosis in animal cells',
  svg: fork('Osmosis in plant and animal cells', 'What happens depends on the water potential of the surroundings',
    { head: 'Cell in a solution', body: 'Compare the water potential outside with the cell', fill: C.cream },
    [
      { head: 'Higher water potential than the cell', fill: C.tealLight, body: ['Pure water or a dilute solution', 'Water moves in', 'Plant cell: turgid', 'Animal cell: swells and may burst'] },
      { head: 'Same water potential', fill: C.tealLight, body: ['No net movement of water', 'Plant cell: no change', 'Animal cell: no change'] },
      { head: 'Lower water potential than the cell', fill: C.tealLight, body: ['A concentrated solution', 'Water moves out', 'Plant cell: flaccid, then plasmolysed', 'Animal cell: shrinks'] },
    ], { W: 1200, size: 18, srcW: 520 }),
  alt: 'A box labelled cell in a solution has three arrows leading to three outcomes. Surroundings with a higher water potential than the cell, such as pure water or a dilute solution: water moves in, a plant cell becomes turgid and an animal cell swells and may burst. Surroundings with the same water potential: no net movement of water, and no change to plant or animal cells. Surroundings with a lower water potential, such as a concentrated solution: water moves out, a plant cell becomes flaccid and then plasmolysed, and an animal cell shrinks.',
  caption: 'The direction of net water movement depends on the water potential outside the cell.',
}];
