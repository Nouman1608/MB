// Figure for OxfordAQA A-level Chemistry 9620 3.3.11.2: why aliphatic amines are stronger bases than ammonia and aromatic amines weaker.
import { C, t, tc, arrow, finish, pnl, card, A, bond, curly, lonePair, ring } from './_oxa-chem-g4-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-11-2';
const w = { fill: '#ffffff', r: 14, size: 19 };
function fig() {
  const o = [];
  card(o, 50, 110, 260, 355, 'Aliphatic amine', '#e8efe0', C.tealDark); card(o, 320, 110, 260, 355, 'Ammonia', C.tealLight, C.tealDark); card(o, 590, 110, 260, 355, 'Aromatic amine', '#f6e3d6', C.rust);
  o.push('<g transform="translate(0,-45)">');
  A(o, 180, 270, 'N', { fill: '#e8efe0' }); o.push(lonePair(180, 232, 'up'));
  o.push(bond(180, 270, 125, 310, { gap1: 15, gap2: 12 })); A(o, 118, 316, 'R', { ...w, fill: '#e8efe0' });
  o.push(bond(180, 270, 235, 310, { gap1: 15, gap2: 12 })); A(o, 242, 316, 'H', { ...w, fill: '#e8efe0' });
  o.push(bond(180, 270, 180, 335, { gap1: 15, gap2: 12 })); A(o, 180, 345, 'H', { ...w, fill: '#e8efe0' });
  o.push(tc(180, 395, 'alkyl group releases', { size: 14.5 })); o.push(tc(180, 415, 'electrons towards N', { size: 14.5 }));
  o.push(tc(180, 450, 'lone pair more available', { size: 14.5, weight: 700, fill: C.tealDark })); o.push(tc(180, 470, 'STRONGER base than NH₃', { size: 14.5, weight: 700, fill: C.tealDark }));
  // ammonia
  A(o, 450, 270, 'N', { fill: C.tealLight }); o.push(lonePair(450, 232, 'up'));
  o.push(bond(450, 270, 395, 310, { gap1: 15, gap2: 12 })); A(o, 388, 316, 'H', { ...w, fill: C.tealLight });
  o.push(bond(450, 270, 505, 310, { gap1: 15, gap2: 12 })); A(o, 512, 316, 'H', { ...w, fill: C.tealLight });
  o.push(bond(450, 270, 450, 335, { gap1: 15, gap2: 12 })); A(o, 450, 345, 'H', { ...w, fill: C.tealLight });
  o.push(tc(450, 395, 'only H on N: no effect', { size: 14.5 }));
  o.push(tc(450, 450, 'reference lone pair', { size: 14.5, weight: 700, fill: C.tealDark }));
  // aromatic
  ring(o, 770, 285, 40);
  A(o, 690, 330, 'N', { fill: '#f6e3d6' }); o.push(bond(690, 330, 736, 307, { gap1: 15 })); o.push(lonePair(676, 296, 'up'));
  o.push(bond(690, 330, 650, 365, { gap1: 15, gap2: 12 })); A(o, 644, 372, 'H', { ...w, fill: '#f6e3d6' });
  o.push(bond(690, 330, 730, 370, { gap1: 15, gap2: 12 })); A(o, 736, 376, 'H', { ...w, fill: '#f6e3d6' });
  o.push(curly(676, 290, 690, 250, 738, 268));
  o.push(tc(720, 415, 'lone pair delocalised', { size: 14.5 })); o.push(tc(720, 435, 'into the benzene ring', { size: 14.5 }));
  o.push(tc(720, 465, 'less available: WEAKER base', { size: 14.5, weight: 700, fill: C.rust })); o.push(tc(720, 485, 'than NH₃', { size: 14.5, weight: 700, fill: C.rust }));
  o.push('</g>');
  o.push(arrow(80, 490, 820, 490, { w: 3, color: C.muted })); o.push(t(80, 520, 'stronger base', { size: 15, weight: 700, fill: C.tealDark })); o.push(t(820, 520, 'weaker base', { size: 15, weight: 700, fill: C.rust, anchor: 'end' }));
  return finish(o, 535, 'Base strength of amines', ['An amine acts as a base by using the lone pair on N to accept H^+^: RNH₂ + H^+^ → RNH₃^+^. The more available the lone pair, the stronger the base.']);
}
export const figures = [{ name: '01-amine-base-strength', after: '## Comparing base strength', svg: fig(),
  alt: 'Three cards compare base strength. In an aliphatic amine R-NH2 the alkyl group releases electrons towards nitrogen, so the nitrogen lone pair is more available and the amine is a stronger base than ammonia. Ammonia, with only hydrogens on nitrogen, is the reference. In an aromatic amine the nitrogen lone pair is delocalised into the benzene ring, shown by a curly arrow, so it is less available and the amine is a weaker base than ammonia.',
  caption: 'Alkyl groups make the N lone pair more available (stronger base); delocalisation into a benzene ring makes it less available (weaker base).' }];
