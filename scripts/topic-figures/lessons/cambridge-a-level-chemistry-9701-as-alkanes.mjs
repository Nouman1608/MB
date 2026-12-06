// Figure for Cambridge A Level Chemistry 9701 (AS), Alkanes: the free-radical chain with chlorine and ethane (equations in the notes).
import { C, t, tc, bx, arrow, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-alkanes';
function fig() {
  const o = [];
  bx(o, 50, 110, 800, 70, ['Initiation: UV light causes homolytic fission', 'Cl₂ → 2Cl•'], { size: 19, fill: '#fbf1d2', edge: C.olive });
  o.push(tc(450, 218, 'Propagation: a radical is used and a radical is regenerated, so a chain reaction', { size: 17, weight: 700, fill: C.tealDark }));
  bx(o, 50, 250, 330, 90, ['Step 1', 'Cl• + C₂H₆ → C₂H₅• + HCl'], { size: 18 });
  bx(o, 520, 250, 330, 90, ['Step 2', 'C₂H₅• + Cl₂ → C₂H₅Cl + Cl•'], { size: 18 });
  o.push(arrow(384, 285, 516, 285, { w: 4 })); o.push(tc(450, 272, 'C₂H₅•', { size: 17, weight: 700, fill: C.rust }));
  o.push(`<path d="M685,344 C685,420 215,420 215,346" fill="none" stroke="${C.rust}" stroke-width="4" marker-end="url(#ahR)"/>`);
  o.push(tc(450, 432, 'Cl• regenerated', { size: 17, weight: 700, fill: C.rust }));
  return finish(o, 455, 'Free-radical substitution: ethane and chlorine', ['Further substitution (C₂H₄Cl₂ and beyond) and termination (giving butane) lead to a product mixture. Excess alkane favours the monosubstituted product.']);
}
export const figures = [{ name: '01-radical-chain', after: '## Free-radical substitution: bromine and ethane', svg: fig(),
  alt: 'Free-radical substitution of ethane with chlorine. Initiation: Cl2 gives 2Cl radicals in UV light. Propagation: Cl radical plus C2H6 gives C2H5 radical plus HCl; C2H5 radical plus Cl2 gives C2H5Cl plus a Cl radical, which restarts step 1.',
  caption: 'Free-radical substitution: UV initiation, then a two-step propagation cycle in which Cl• is regenerated.' }];
