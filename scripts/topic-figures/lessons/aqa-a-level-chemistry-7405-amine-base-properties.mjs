// Figure for AQA A-level Chemistry 7405, Amine base properties: strength order and lone pair availability.
import { C, t, tc, arrow, finish, pnl, node } from './_aqa-chem-c02-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-amine-base-properties';
function fig() {
  const o = []; pnl(o, 110, 340, 'Base strength depends on the lone pair on nitrogen');
  const xs = [70, 345, 620], w = 210, y = 200, h = 150;
  const cards = [
    ['C₆H₅NH₂', 'phenylamine', 'phenyl delocalises', 'the lone pair', 'Lone pair: LOW', 'Weakest'],
    ['NH₃', 'ammonia', 'no donating group', '', 'Lone pair: MEDIUM', 'Middle'],
    ['CH₃CH₂NH₂', 'primary aliphatic amine', 'alkyl group donates', 'electron density to N', 'Lone pair: HIGH', 'Strongest'],
  ];
  cards.forEach((c, i) => {
    node(o, xs[i], y, w, h, [c[0], c[1], c[2], c[3] || ' ', c[4]], { size: 16, fill: C.tealLight });
    o.push(tc(xs[i] + w / 2, y - 14, c[5], { size: 17, weight: 700, fill: C.tealDark }));
  });
  o.push(tc(310, y + h / 2 + 4, '<', { size: 30, weight: 700 })); o.push(tc(585, y + h / 2 + 4, '<', { size: 30, weight: 700 }));
  o.push(arrow(90, 400, 810, 400, { w: 4 }));
  o.push(tc(450, 436, 'increasing base strength: more available lone pair', { size: 17, weight: 700, fill: C.tealDark }));
  return finish(o, 450, 'Amines as bases: strength order', ['A base is a proton acceptor: the lone pair on nitrogen forms a dative covalent bond to H^+^. The more available the lone pair, the stronger the base.']);
}
export const figures = [{ name: '01-base-strength-order', after: '## The order of base strength', svg: fig(),
  alt: 'Base strength increases from phenylamine C6H5NH2 (lone pair low, because the phenyl group delocalises it) to ammonia NH3 (lone pair medium, no donating group) to a primary aliphatic amine such as CH3CH2NH2 (lone pair high, because the alkyl group donates electron density to nitrogen).',
  caption: 'Phenylamine < ammonia < primary aliphatic amine: the more available the nitrogen lone pair, the stronger the base.' }];
