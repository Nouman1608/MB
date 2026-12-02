// Cambridge O Level Biology 5090 6.2: chains of reasoning for nitrate and magnesium (lesson and notes agree).
import { C, eqrows, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'mineral-nutrition';
export const figures = [{
  name: '01-ion-chains', after: '## Magnesium ions and chlorophyll',
  svg: eqrows('What each ion is used for', 'Shortage of the ion leads to a deficiency symptom', [
    { label: 'Nitrate ions', fill: C.teal, steps: [
      { head: 'Amino acids', body: 'Made using the nitrogen in nitrate', fill: C.cream },
      { head: 'Proteins', body: 'Needed for growth and for enzymes', fill: C.tealLight },
      { head: 'Shortage', body: 'Stunted growth', fill: '#f1d3c3' },
    ] },
    { label: 'Magnesium ions', fill: C.teal, steps: [
      { head: 'Chlorophyll', body: 'Each chlorophyll molecule contains magnesium', fill: C.cream },
      { head: 'Photosynthesis', body: 'Chlorophyll absorbs light', fill: C.tealLight },
      { head: 'Shortage', body: 'Yellow leaves, less glucose made', fill: '#f1d3c3' },
    ] },
  ], { W: 1100, labelW: 200, gap: 60, join: 60 }),
  alt: 'Two rows of boxes joined by arrows from left to right. Nitrate ions: amino acids, made using the nitrogen in nitrate; then proteins, needed for growth and for enzymes; then, with a shortage, stunted growth. Magnesium ions: chlorophyll, each molecule containing magnesium; then photosynthesis, because chlorophyll absorbs light; then, with a shortage, yellow leaves and less glucose made.',
  caption: 'Nitrate is needed for amino acids and proteins; magnesium is needed for chlorophyll.',
}];
