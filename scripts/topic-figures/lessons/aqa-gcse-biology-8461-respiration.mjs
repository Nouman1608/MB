// AQA GCSE Biology 4.4.2: word equations and the comparison sentences (notes).
import { grid } from '../aqa-gcse-biology-helpers.mjs';
export const slug = 'aqa-gcse-biology-8461-respiration';
export const figures = [{
  name: '01-respiration-equations', after: '## Comparing aerobic and anaerobic respiration',
  svg: grid('Aerobic and anaerobic respiration', 'Word equations and how the two types compare', ['Type', 'Word equation', 'Needs oxygen?', 'Energy transferred'], [
    ['Aerobic', 'glucose + oxygen → carbon dioxide + water', 'Yes', 'Much more'],
    ['Anaerobic in muscles', 'glucose → lactic acid', 'No', 'Much less'],
    ['Anaerobic in plants and yeast', 'glucose → ethanol + carbon dioxide', 'No', 'Much less'],
  ], [220, 340, 150, 170], { W: 900, size: 18 }),
  alt: 'A table comparing three types of respiration. Aerobic: glucose plus oxygen gives carbon dioxide plus water, needs oxygen, transfers much more energy. Anaerobic in muscles: glucose gives lactic acid, does not need oxygen, transfers much less energy. Anaerobic in plants and yeast: glucose gives ethanol plus carbon dioxide, does not need oxygen, transfers much less energy.',
  caption: 'Aerobic respiration needs oxygen and transfers much more energy than anaerobic respiration.',
}];
