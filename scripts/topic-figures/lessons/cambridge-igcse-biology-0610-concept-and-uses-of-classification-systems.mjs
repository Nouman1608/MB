// Cambridge IGCSE Biology 0610 1.2: the binomial system, using Panthera leo and Panthera tigris.
import { C, grid, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'concept-and-uses-of-classification-systems';
export const facts = ['panthera leo', 'panthera tigris', 'genus', 'lower case', 'capital letter'];
export const figures = [{
  name: '01-binomial-rules', after: '## 1.2.3 The binomial system',
  svg: grid('The binomial system', 'A two-part name showing the genus and the species',
    ['Rule', 'Example'],
    [['Genus first, with a capital letter', '<tspan font-style="italic">Panthera</tspan>'],
     ['Species second, in lower case', '<tspan font-style="italic">leo</tspan>'],
     ['Italics in print', '<tspan font-style="italic">Panthera</tspan> <tspan font-style="italic">leo</tspan>'],
     ['Genus may be shortened after first use', '<tspan font-style="italic">P.</tspan> <tspan font-style="italic">leo</tspan>'],
     ['Same genus means closely related', '<tspan font-style="italic">Panthera</tspan> <tspan font-style="italic">leo</tspan> (lion) and <tspan font-style="italic">Panthera</tspan> <tspan font-style="italic">tigris</tspan> (tiger)']],
    [450, 450], { W: 960, size: 20, firstBold: false }),
  alt: 'A table of the rules for binomial names. The genus comes first with a capital letter, for example Panthera. The species comes second in lower case, for example leo. In print the name is in italics, as in Panthera leo. The genus may be shortened after first use, as in P. leo. Organisms in the same genus are closely related, such as Panthera leo, the lion, and Panthera tigris, the tiger.',
  caption: 'A binomial name gives the genus then the species, for example Panthera leo.',
}];
