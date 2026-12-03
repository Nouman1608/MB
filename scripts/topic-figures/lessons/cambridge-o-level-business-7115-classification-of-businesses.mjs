import { C, svg, tx, rect, pill, harrow, para } from './_o-level-business-7115-helpers.mjs';
export const slug = 'cambridge-o-level-business-7115-classification-of-businesses';
let b = '';
const cols = [[30, 'Primary', C.tealLight, C.tealDark], [320, 'Secondary', C.cream, C.olive], [610, 'Tertiary', '#f3d9c8', C.rust]];
cols.forEach(([x, n, f, e]) => { b += pill(x, 110, 260, 50, n + ' sector', { fill: f, edge: e, size: 21 }); });
const box = (x, y, a, d, e) => rect(x, y, 260, 80, { fill: '#ffffff', edge: e }) + tx(x + 16, y + 30, a, { size: 19, weight: 700 }) + tx(x + 16, y + 58, d, { size: 17 });
b += box(30, 176, '1. Cotton farm', 'Grows and picks cotton', C.tealDark);
b += box(320, 176, '2. Spinning mill', 'Spins cotton into yarn', C.olive);
b += box(320, 266, '3. Garment factory', 'Cuts and sews shirts', C.olive);
b += box(610, 176, '4. Lorry firm', 'Delivers shirts to shops', C.rust);
b += box(610, 266, '5. Clothing shop', 'Sells to customers', C.rust);
b += pill(30, 370, 840, 56, 'Bank (tertiary): lends to every firm in the chain', { fill: '#f3d9c8', edge: C.rust, size: 19 });
b += tx(450, 468, 'Each stage depends on the others: a problem at one stage affects the rest. Stages 1 to 5 follow the product.', { size: 17, anchor: 'middle', fill: C.muted });
export const figures = [{
  name: '01-chain-of-production',
  svg: svg(900, 500, 'A chain of production: the cotton shirt', b),
  alt: 'A cotton shirt passes through the sectors. Primary: a cotton farm grows and picks cotton. Secondary: a spinning mill spins cotton into yarn and a garment factory cuts and sews shirts. Tertiary: a lorry firm delivers shirts to shops and a clothing shop sells to customers. A bank, also tertiary, lends to every firm in the chain.',
  caption: 'The sectors are interdependent: tertiary services such as banking support every stage.',
  after: '## The basis of classification',
}];
