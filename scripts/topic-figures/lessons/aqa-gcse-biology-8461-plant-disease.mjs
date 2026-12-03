// AQA GCSE Biology 4.3.3: nitrate and magnesium deficiency chains (notes).
import { C } from '../style.mjs';
import { cols } from '../aqa-gcse-biology-helpers.mjs';
export const slug = 'aqa-gcse-biology-8461-plant-disease';
export const figures = [{
  name: '01-ion-deficiencies', after: '## Ion deficiencies are not infections',
  svg: cols('Two ion deficiencies', 'No pathogen is involved: the plant lacks an ion', [
    { head: 'Nitrate deficiency', fill: C.cream, steps: ['Nitrate is needed for protein synthesis, so growth', 'No nitrate: no amino acids', 'No proteins, so no new cells', { head: 'Sign: stunted growth', fill: '#f3d9c8' }] },
    { head: 'Magnesium deficiency', fill: C.tealLight, steps: ['Magnesium is needed to make chlorophyll', 'No magnesium: less chlorophyll', 'Less light absorbed, so less photosynthesis', { head: 'Sign: chlorosis (yellow leaves)', fill: '#f3d9c8' }] },
  ]),
  alt: 'Two columns of boxes joined by down arrows. Nitrate deficiency: nitrate is needed for protein synthesis and so growth, with no nitrate there are no amino acids, so no proteins and no new cells, and the sign is stunted growth. Magnesium deficiency: magnesium is needed to make chlorophyll, with no magnesium there is less chlorophyll, so less light is absorbed and less photosynthesis happens, and the sign is chlorosis, which is yellow leaves.',
  caption: 'Nitrate deficiency stunts growth; magnesium deficiency causes yellow leaves.',
}];
