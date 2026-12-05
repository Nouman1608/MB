// Cambridge IGCSE Biology 0610 19.2: a rocky-shore food chain with trophic levels (lesson and notes agree).
import { C, hflow, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'food-chains-and-food-webs';
export const facts = ['seaweed', 'periwinkle', 'crab', 'gull', 'bird of prey', 'producer', 'primary consumer', 'secondary consumer', 'tertiary consumer', 'quaternary consumer'];
export const figures = [{
  name: '01-trophic-levels', after: '## Building a food chain from a description',
  svg: hflow('A rocky-shore food chain', 'Arrows point towards the eater: the direction of energy transfer',
    [{ head: 'Seaweed', body: ['Trophic level 1', 'producer'], fill: '#d9ead3' },
     { head: 'Periwinkle', body: ['Trophic level 2', 'primary consumer'], fill: C.tealLight },
     { head: 'Crab', body: ['Trophic level 3', 'secondary consumer'], fill: C.tealLight },
     { head: 'Gull', body: ['Trophic level 4', 'tertiary consumer'], fill: C.tealLight },
     { head: 'Bird of prey', body: ['Trophic level 5', 'quaternary consumer'], fill: C.tealLight }],
    { W: 1200, size: 18, gap: 40 }),
  alt: 'A food chain on a rocky shore with five boxes joined by arrows that point towards the eater. Seaweed is trophic level 1, a producer. The periwinkle is level 2, a primary consumer. The crab is level 3, a secondary consumer. The gull is level 4, a tertiary consumer. The bird of prey is level 5, a quaternary consumer.',
  caption: 'In a food chain the arrows point towards the eater, the direction of energy transfer.',
}];
