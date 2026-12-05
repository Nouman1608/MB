// Cambridge IGCSE Biology 0610 3.1: the four factors that affect the rate of diffusion.
import { C, grid, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'diffusion';
export const facts = ['surface area', 'temperature', 'concentration gradient', 'distance', 'kinetic energy'];
export const figures = [{
  name: '01-four-factors', after: '## 3.1.5 Investigating the four factors',
  svg: grid('Four factors that affect diffusion', 'The syllabus limits the investigation to these four',
    ['Factor', 'Faster when', 'Because'],
    [['Surface area', 'Larger', 'More particles cross at once'],
     ['Temperature', 'Higher', 'Particles have more kinetic energy, move faster'],
     ['Concentration gradient', 'Steeper', 'More net movement down the gradient'],
     ['Distance', 'Shorter', 'Less far to travel']],
    [280, 170, 450], { W: 960, size: 20 }),
  alt: 'A table of four factors that affect the rate of diffusion. Surface area: faster when larger, because more particles cross at once. Temperature: faster when higher, because particles have more kinetic energy and move faster. Concentration gradient: faster when steeper, because there is more net movement down the gradient. Distance: faster when shorter, because the particles have less far to travel.',
  caption: 'Diffusion is faster with a larger surface area, a higher temperature, a steeper concentration gradient and a shorter distance.',
}];
