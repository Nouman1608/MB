// Cambridge O Level Biology 5090 15.2: accommodation of the eye (lesson and notes agree).
import { C, fork, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'mammalian-sense-organs';
export const figures = [{
  name: '01-accommodation', after: '## Accommodation',
  svg: fork('Accommodation: focusing the eye', 'The ciliary muscles control the shape of the lens',
    { head: 'Light from an object', body: 'Must be focused on the retina', fill: C.cream },
    [
      { head: 'Near object', fill: C.tealLight, body: ['Ciliary muscles contract', 'Suspensory ligaments slack (less tension)', 'Lens thicker and more curved', 'More refraction'] },
      { head: 'Distant object', fill: C.tealLight, body: ['Ciliary muscles relax', 'Suspensory ligaments taut (more tension)', 'Lens thinner and flatter', 'Less refraction'] },
    ], { W: 960, size: 18 }),
  alt: 'A box labelled light from an object, which must be focused on the retina, has two arrows. For a near object, the ciliary muscles contract, the suspensory ligaments are slack with less tension, the lens is thicker and more curved, and there is more refraction. For a distant object, the ciliary muscles relax, the suspensory ligaments are taut with more tension, the lens is thinner and flatter, and there is less refraction.',
  caption: 'Near: muscles contract, ligaments loose, lens fat. Far: muscles relax, ligaments tight, lens thin.',
}];
