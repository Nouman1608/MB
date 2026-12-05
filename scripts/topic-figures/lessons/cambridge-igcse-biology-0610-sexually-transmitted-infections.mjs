// Cambridge IGCSE Biology 0610 11.4 / 16.x: how HIV is transmitted, by route and body fluid.
import { C, grid, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'sexually-transmitted-infections';
export const facts = ['unprotected sexual intercourse', 'sharing needles', 'transfusion', 'semen', 'vaginal fluids', 'breast milk', 'blood'];
export const figures = [{
  name: '01-hiv-transmission', after: '## How HIV is transmitted',
  svg: grid('How HIV is transmitted', 'In blood, semen, vaginal fluids and breast milk',
    ['Route', 'Fluid'],
    [['Unprotected sexual intercourse', 'Semen, vaginal fluids'],
     ['Sharing needles', 'Blood'],
     ['Transfusion of infected blood or blood products', 'Blood'],
     ['Mother to child: across the placenta, at birth, in breast milk', 'Blood, breast milk']],
    [600, 300], { W: 960, size: 20, firstBold: false }),
  alt: 'A table of ways HIV is transmitted and the fluid involved. Unprotected sexual intercourse: semen and vaginal fluids. Sharing needles: blood. Transfusion of infected blood or blood products: blood. Mother to child, across the placenta, at birth or in breast milk: blood and breast milk.',
  caption: 'HIV passes between people in blood, semen, vaginal fluids and breast milk.',
}];
