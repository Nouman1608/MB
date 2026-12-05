// Resolving a many-to-many relationship with a link entity (revision notes 4.10.1). Entity names Member and Book come from the notes' assumption example.
import { C, svg, t, panel, ctext, arr, W, box } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-conceptual-data-models-er-modelling';
export const keys = ['many-to-many', 'link entity', 'Member', 'Book'];

const lineS = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.ink}" stroke-width="3"/>`;
let b = '';
b += panel(30, 108, 840, 170);
b += t(60, 144, 'Before: a many-to-many relationship', { size: 20, weight: 700, fill: C.rust });
b += box(110, 170, 200, 70, 'Member');
b += box(590, 170, 200, 70, 'Book');
b += lineS(310, 205, 590, 205);
b += t(322, 192, 'many', { size: 18, weight: 700 });
b += t(578, 192, 'many', { size: 18, weight: 700, anchor: 'end' });
b += ctext(450, 232, 'many-to-many', { size: 18, fill: C.muted });
b += arr(450, 282, 450, 318, { w: 4 });
b += panel(30, 322, 840, 230);
b += t(60, 358, 'After: resolved by adding a named link entity with its own identifier', { size: 20, weight: 700, fill: C.tealDark });
b += box(60, 410, 190, 70, 'Member');
b += box(355, 400, 190, 90, 'Link entity', ['named, with an', 'identifier'], { fill: C.cream, edge: C.olive });
b += box(650, 410, 190, 70, 'Book');
b += lineS(250, 445, 355, 445);
b += lineS(545, 445, 650, 445);
b += t(256, 432, '1', { size: 18, weight: 700 });
b += t(338, 432, 'many', { size: 18, weight: 700, anchor: 'end' });
b += t(562, 432, 'many', { size: 18, weight: 700 });
b += t(644, 432, '1', { size: 18, weight: 700, anchor: 'end' });
b += ctext(450, 530, 'Two one-to-many relationships replace the many-to-many', { size: 18, fill: C.muted });
export const figures = [{
  name: '01-resolve-many-to-many',
  after: '## Resolving many-to-many relationships',
  svg: svg(W, 580, 'Resolving a many-to-many relationship', b),
  alt: 'Above, Member and Book are joined by a many-to-many relationship. Below, a named link entity with its own identifier sits between them: Member to the link entity is one-to-many, and Book to the link entity is one-to-many, so two one-to-many relationships replace the many-to-many.',
  caption: 'A many-to-many relationship is resolved by adding a named link entity with its own identifier.',
}];
