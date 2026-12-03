// Cambridge O Level Biology 5090 13.1: how urea is made and removed (steps common to lesson and notes).
import { C, stack, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'excretion';
export const figures = [{
  name: '01-urea-pathway', after: '### How urea is made',
  svg: stack('From excess amino acids to urine', 'Urea is a toxic waste product', [
    { head: '1. Liver', body: 'Excess amino acids go to the liver', fill: C.cream },
    { head: '2. Deamination', body: 'The nitrogen-containing part is removed', fill: C.tealLight },
    { head: '3. Urea', body: 'The nitrogen-containing part is made into urea', fill: C.tealLight },
    { head: '4. Blood plasma', body: 'Urea is carried in the blood plasma to the kidneys', fill: C.tealLight },
    { head: '5. Urine', body: 'The kidneys remove urea in the urine', fill: '#d9ead3' },
  ], { boxW: 720, gap: 36 }),
  alt: 'Five boxes joined by downward arrows. One: excess amino acids go to the liver. Two: the nitrogen-containing part is removed, which is deamination. Three: the nitrogen-containing part is made into urea. Four: urea is carried in the blood plasma to the kidneys. Five: the kidneys remove urea in the urine.',
  caption: 'Urea is made in the liver and removed by the kidneys.',
}];
