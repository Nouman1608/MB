// Cambridge O Level Biology 5090 3.2: ion uptake by root hair cells (lesson and notes agree).
import { C, hflow, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'active-transport';
export const figures = [{
  name: '01-root-hair-uptake', after: '## Ion uptake by root hair cells',
  svg: hflow('Ion uptake by root hair cells', 'Ions move from a lower to a higher concentration', [
    { head: 'Soil water', body: 'Low concentration of ions such as nitrate and magnesium', fill: C.cream },
    { head: 'Active transport', body: 'Uses energy released by respiration; root hair cells have many mitochondria', fill: C.tealLight },
    { head: 'Root hair cell', body: 'Higher concentration of the ions', fill: '#d9ead3' },
  ], { W: 1100, gap: 56 }),
  alt: 'Three boxes joined by arrows from left to right. Soil water has a low concentration of ions such as nitrate and magnesium. Active transport uses energy released by respiration, and root hair cells have many mitochondria. The root hair cell has a higher concentration of the ions.',
  caption: 'Active transport moves ions into root hair cells against the concentration gradient.',
}];
