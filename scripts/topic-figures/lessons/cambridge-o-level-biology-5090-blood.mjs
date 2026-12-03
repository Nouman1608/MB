// Cambridge O Level Biology 5090 9.2: clotting in order (notes wording; lesson says "cut", notes "damaged").
import { C, stack, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'blood';
export const figures = [{
  name: '01-clotting', after: '## Platelets',
  svg: stack('Blood clotting', 'Platelets start the process', [
    { head: '1. Vessel damaged', body: 'A blood vessel is damaged', fill: C.cream },
    { head: '2. Platelets', body: 'Platelets help start the clotting process', fill: C.tealLight },
    { head: '3. Fibrinogen to fibrin', body: 'Soluble fibrinogen is converted to insoluble fibrin', fill: C.tealLight },
    { head: '4. Clot', body: 'Fibrin forms a mesh that traps red blood cells and forms a clot', fill: C.tealLight },
    { head: '5. Result', body: 'The clot prevents blood loss and stops pathogens entering', fill: '#d9ead3' },
  ], { boxW: 700, gap: 36 }),
  alt: 'Five boxes joined by downward arrows. One: a blood vessel is damaged. Two: platelets help start the clotting process. Three: soluble fibrinogen is converted to insoluble fibrin. Four: fibrin forms a mesh that traps red blood cells and forms a clot. Five: the clot prevents blood loss and stops pathogens entering.',
  caption: 'Platelets start clotting, and fibrin forms the mesh of the clot.',
}];
