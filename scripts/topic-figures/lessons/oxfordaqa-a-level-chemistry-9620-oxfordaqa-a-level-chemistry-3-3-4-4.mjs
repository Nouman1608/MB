// Figure for OxfordAQA A-level Chemistry 9620 3.3.4.4: ring-opening of epoxyethane by water (four curly arrows).
import { C, t, tc, finish, pnl, A, bond, curly, lonePair } from './_oxa-chem-g4-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-4-4';
function fig() {
  const o = [];
  pnl(o, 110, 350, 'Arrows 1 and 2: ring opens', 50, 420); pnl(o, 110, 350, 'Arrows 3 and 4: proton transfer', 480, 370);
  const O = [170, 200], L = [95, 310], R = [245, 310];
  o.push(bond(...O, ...L, { gap1: 16, gap2: 26 })); o.push(bond(...O, ...R, { gap1: 16, gap2: 26 })); o.push(bond(...L, ...R, { gap1: 26, gap2: 26 }));
  A(o, ...O, 'O', { fill: '#ffffff' }); A(o, ...L, 'CH₂', { fill: '#ffffff', r: 26, size: 20 }); A(o, ...R, 'CH₂', { fill: '#ffffff', r: 26, size: 20 });
  o.push(tc(245, 354, 'δ+', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(tc(170, 392, 'ring angles about 60°', { size: 14.5, fill: C.muted }));
  A(o, 360, 310, 'O', { fill: '#ffffff' }); A(o, 405, 268, 'H', { fill: '#ffffff', r: 13, size: 18 }); A(o, 405, 352, 'H', { fill: '#ffffff', r: 13, size: 18 });
  o.push(bond(360, 310, 405, 268, { gap1: 14, gap2: 12 })); o.push(bond(360, 310, 405, 352, { gap1: 14, gap2: 12 }));
  o.push(lonePair(340, 310, 'left'));
  o.push(curly(332, 310, 305, 316, 276, 310));
  o.push(tc(305, 338, '1', { size: 19, weight: 700, fill: C.rust }));
  o.push(curly(214, 254, 238, 205, 188, 196));
  o.push(tc(236, 200, '2', { size: 19, weight: 700, fill: C.rust }));
  o.push(tc(360, 392, 'H₂O (nucleophile)', { size: 15, weight: 700, fill: C.tealDark }));
  // intermediate
  A(o, 530, 335, 'O', { fill: '#ffffff' }); o.push(t(500, 322, '−', { size: 26, weight: 700 }));
  o.push(lonePair(530, 296, 'up'));
  A(o, 600, 335, 'CH₂', { fill: '#ffffff', r: 26, size: 20 }); A(o, 680, 335, 'CH₂', { fill: '#ffffff', r: 26, size: 20 });
  o.push(bond(530, 335, 600, 335, { gap1: 16, gap2: 26 })); o.push(bond(600, 335, 680, 335, { gap1: 26, gap2: 26 }));
  A(o, 760, 335, 'O', { fill: '#ffffff' }); o.push(t(732, 318, '+', { size: 26, weight: 700 }));
  o.push(bond(680, 335, 760, 335, { gap1: 26, gap2: 16 }));
  A(o, 830, 262, 'H', { fill: '#ffffff', r: 13, size: 18 }); A(o, 760, 405, 'H', { fill: '#ffffff', r: 13, size: 18 });
  o.push(bond(760, 335, 830, 262, { gap1: 14, gap2: 12 })); o.push(bond(760, 335, 760, 405, { gap1: 14, gap2: 12 }));
  o.push(curly(530, 289, 660, 190, 826, 244)); o.push(tc(670, 214, '3', { size: 19, weight: 700, fill: C.rust }));
  o.push(curly(796, 299, 806, 330, 779, 338)); o.push(tc(814, 350, '4', { size: 19, weight: 700, fill: C.rust }));
  o.push(tc(640, 438, 'intermediate with O^−^ and O^+^H₂', { size: 14.5, fill: C.muted }));
  pnl(o, 480, 110, 'Product', 50, 800);
  o.push(tc(450, 550, 'C₂H₄O + H₂O → HOCH₂CH₂OH   (ethane-1,2-diol, used as antifreeze)', { size: 18, weight: 700 }));
  o.push(tc(450, 575, 'A large excess of water makes mainly the diol.', { size: 15, fill: C.muted }));
  return finish(o, 600, 'Epoxyethane ring opening', ['The strained three-membered ring (bond angles about 60°) has polar C–O bonds, so a ring carbon is δ+. The nucleophile attacks it, one ring C–O bond breaks and the strain is relieved.']);
}
export const figures = [{ name: '01-epoxyethane-water-mechanism', after: '## Reactions with water and alcohols', svg: fig(),
  alt: 'Mechanism of epoxyethane with water in four numbered curly arrows. Arrow 1 goes from a lone pair on the oxygen of water to a delta-plus ring carbon. Arrow 2 goes from the ring C-O bond to the ring oxygen, opening the ring and giving an intermediate with O minus at one end and O plus H2 at the other. Arrow 3 goes from a lone pair on O minus to a hydrogen on O plus, and arrow 4 from the O-H bond to the oxygen, giving ethane-1,2-diol, HOCH2CH2OH.',
  caption: 'Epoxyethane + water: arrows 1 and 2 open the strained ring, arrows 3 and 4 transfer a proton to give ethane-1,2-diol.' }];
