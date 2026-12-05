// Cambridge IGCSE Biology 0610 3.3: diffusion, osmosis and active transport side by side.
import { C, grid, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'active-transport';
export const facts = ['dilute', 'concentrated', 'respiration'];
export const figures = [{
  name: '01-three-processes', after: '### Comparing the three processes',
  svg: grid('Diffusion, osmosis and active transport', 'Only active transport needs energy from respiration',
    ['', 'Diffusion', 'Osmosis', 'Active transport'],
    [['Moves', 'Particles', 'Water', 'Particles (ions, glucose)'],
     ['Direction', 'High to low concentration', 'Dilute to concentrated', 'Low to high concentration'],
     ['Energy from respiration', 'No', 'No', 'Yes']],
    [250, 200, 200, 250], { W: 960, size: 19 }),
  alt: 'A table comparing three processes. Diffusion moves particles from high to low concentration and needs no energy from respiration. Osmosis moves water from dilute to concentrated and needs no energy from respiration. Active transport moves particles such as ions and glucose from low to high concentration and does need energy from respiration.',
  caption: 'Only active transport moves particles from low to high concentration using energy from respiration.',
}];
