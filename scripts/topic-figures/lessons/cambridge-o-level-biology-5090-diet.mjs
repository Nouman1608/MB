// Cambridge O Level Biology 5090 8.1: deficiency diseases and symptoms (lesson and notes agree).
import { C, eqrows, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'diet';
const row = (label, d, s) => ({ label, fill: C.teal, steps: [{ head: d, fill: C.cream }, { body: s, fill: '#f1d3c3', arrow: 'symptoms' }] });
export const figures = [{
  name: '01-deficiency', after: '## The nutrients',
  svg: eqrows('Deficiency diseases', 'What happens when a nutrient is missing from the diet', [
    row('Lack of vitamin C', 'Scurvy', 'Bleeding gums, loose teeth, bruising, slow wound healing, painful joints'),
    row('Lack of vitamin D', 'Rickets', 'Soft, weak bones; bowed legs'),
    row('Lack of calcium', 'Rickets', 'Soft, weak bones; bowed legs'),
    row('Lack of iron', 'Anaemia', 'Tiredness, pale skin, breathlessness'),
  ], { W: 1100, labelW: 250, gap: 110 }),
  alt: 'Four rows, each linking a missing nutrient to a disease and its symptoms. Lack of vitamin C causes scurvy, with bleeding gums, loose teeth, bruising, slow wound healing and painful joints. Lack of vitamin D causes rickets, with soft, weak bones and bowed legs. Lack of calcium also causes rickets. Lack of iron causes anaemia, with tiredness, pale skin and breathlessness.',
  caption: 'Vitamin D and calcium are linked to the same disease, rickets.',
}];
