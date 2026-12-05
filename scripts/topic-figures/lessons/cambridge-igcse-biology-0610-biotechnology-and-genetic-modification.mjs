// Cambridge IGCSE Biology 0610 21.1: four reasons bacteria are useful in biotechnology and genetic modification.
import { C, grid, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'biotechnology-and-genetic-modification';
export const facts = ['rapid reproduction rate', 'ability to make complex molecules', 'few ethical concerns', 'plasmids', 'insulin'];
export const figures = [{
  name: '01-four-reasons', after: '## What the syllabus asks for',
  svg: grid('Why bacteria are useful', 'Four reasons: two Core, two Extended only',
    ['Reason', 'Tier', 'Why it helps'],
    [['Rapid reproduction rate', 'Core', 'A large population, and a large amount of product, in a short time'],
     ['Ability to make complex molecules', 'Core', 'Bacteria build proteins (including enzymes) and, once modified, human proteins such as insulin'],
     ['Few ethical concerns over manipulation and growth', 'Extended only', 'Single cells with no nervous system; far fewer objections than using animals'],
     ['Presence of plasmids', 'Extended only', 'Small DNA loops that can be cut, given a new gene and put back into bacteria']],
    [270, 130, 500], { W: 960, size: 19 }),
  alt: 'A table of four reasons bacteria are useful. Rapid reproduction rate, Core: a large population and a large amount of product in a short time. Ability to make complex molecules, Core: bacteria build proteins including enzymes and, once modified, human proteins such as insulin. Few ethical concerns over manipulation and growth, Extended only: single cells with no nervous system, so far fewer objections than using animals. Presence of plasmids, Extended only: small DNA loops that can be cut, given a new gene and put back into bacteria.',
  caption: 'Bacteria reproduce rapidly and make complex molecules (Core); they raise few ethical concerns and have plasmids (Extended only).',
}];
