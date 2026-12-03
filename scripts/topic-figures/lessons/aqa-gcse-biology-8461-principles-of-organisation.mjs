// AQA GCSE Biology 4.2.1: the five levels of organisation with examples (notes table; lesson table has the same examples).
import { C } from '../style.mjs';
import { hflow } from '../aqa-gcse-biology-helpers.mjs';
export const slug = 'aqa-gcse-biology-8461-principles-of-organisation';
export const figures = [{
  name: '01-levels-of-organisation', after: '## The five levels, with the words that score',
  svg: hflow('Levels of organisation', 'Each level is built from the one before it', [
    { head: 'Cell', body: ['Basic building block of living organisms', 'Animal: muscle cell', 'Plant: palisade cell'], fill: C.tealLight },
    { head: 'Tissue', body: ['A group of cells with a similar structure and function', 'Animal: muscular tissue', 'Plant: xylem'], fill: C.tealLight },
    { head: 'Organ', body: ['Tissues performing a specific function', 'Animal: stomach', 'Plant: leaf'], fill: C.tealLight },
    { head: 'Organ system', body: ['Organs working together', 'Animal: digestive system'], fill: C.tealLight },
    { head: 'Organism', body: ['Organ systems working together', 'Animal: human', 'Plant: sunflower'], fill: C.cream },
  ], { W: 1200, size: 16 }),
  alt: 'Five boxes joined by arrows from left to right: cell, tissue, organ, organ system and organism. A cell is the basic building block of living organisms, for example a muscle cell or a palisade cell. A tissue is a group of cells with a similar structure and function, for example muscular tissue or xylem. An organ is tissues performing a specific function, for example the stomach or a leaf. An organ system is organs working together, for example the digestive system. An organism is organ systems working together, for example a human or a sunflower.',
  caption: 'Cells form tissues, tissues form organs, organs form organ systems, and organ systems form an organism.',
}];
