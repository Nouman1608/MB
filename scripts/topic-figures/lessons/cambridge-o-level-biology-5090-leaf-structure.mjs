// Cambridge O Level Biology 5090 6.x: layers of a leaf from top to bottom (lesson and notes agree).
import { C, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
import { layers } from '../cambridge-o-level-biology-layout.mjs';
export const slug = SLUG + 'leaf-structure';
export const figures = [{
  name: '01-leaf-layers', after: '## A transverse section of a dicotyledonous leaf',
  svg: layers('Layers of a leaf, top to bottom', 'A vascular bundle (xylem and phloem) runs through the middle', [
    { head: 'Cuticle', body: 'Waxy, waterproof and transparent: reduces water loss, lets light through', fill: C.tealLight },
    { head: 'Upper epidermis', body: 'One transparent layer with no chloroplasts: lets light reach the palisade cells', fill: C.tealLight },
    { head: 'Palisade mesophyll', body: 'Tall, narrow cells packed close, with many chloroplasts: main site of photosynthesis', fill: C.tealLight },
    { head: 'Spongy mesophyll', body: 'Rounded, loosely packed cells with fewer chloroplasts and large air spaces: gas movement', fill: C.tealLight },
    { head: 'Lower epidermis', body: 'Contains the stomata and guard cells: gas exchange', fill: C.tealLight },
  ], { boxW: 780, topLabel: 'Top of the leaf (towards the light)', bottomLabel: 'Bottom of the leaf' }),
  alt: 'Five boxes stacked from the top of the leaf to the bottom. Cuticle: waxy, waterproof and transparent, reduces water loss and lets light through. Upper epidermis: one transparent layer with no chloroplasts, lets light reach the palisade cells. Palisade mesophyll: tall narrow cells packed close with many chloroplasts, the main site of photosynthesis. Spongy mesophyll: rounded, loosely packed cells with fewer chloroplasts and large air spaces, for gas movement. Lower epidermis: contains the stomata and guard cells, for gas exchange. A vascular bundle of xylem and phloem runs through the middle.',
  caption: 'The layers of a dicotyledonous leaf, from the cuticle at the top to the lower epidermis.',
}];
