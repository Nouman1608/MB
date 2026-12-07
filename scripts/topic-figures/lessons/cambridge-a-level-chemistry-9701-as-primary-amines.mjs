// Figure for Cambridge A Level Chemistry 9701 (AS), Primary amines: two-step mechanism of chloroethane with ammonia (notes).
import { C, finish, rows3 } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-primary-amines';
function fig() {
  const o = [];
  const y = rows3(o, [
    [['CH₃CH₂Cl + NH₃'], ['step 1: lone pair on N attacks', 'the δ+ carbon; Cl⁻ leaves'], ['CH₃CH₂NH₃⁺ + Cl⁻', 'alkylammonium ion']],
    [['CH₃CH₂NH₃⁺ + NH₃'], ['step 2: a second NH₃', 'removes H⁺'], ['CH₃CH₂NH₂ + NH₄⁺', 'ethylamine']],
  ], { y0: 120, rh: 115, boxH: 88, size: 18 });
  return finish(o, y, 'Chloroethane + ammonia: nucleophilic substitution', ['Overall: CH₃CH₂Cl + 2NH₃ → CH₃CH₂NH₂ + NH₄Cl. Conditions: excess NH₃ in ethanol, heated under pressure in a sealed vessel, because NH₃ is a gas and water would hydrolyse the halogenoalkane.']);
}
export const figures = [{ name: '01-mechanism', after: '## The mechanism', svg: fig(),
  alt: 'Step 1: the lone pair on N of NH3 attacks the delta-plus carbon of CH3CH2Cl and Cl- leaves, giving CH3CH2NH3+. Step 2: a second NH3 removes H+, giving CH3CH2NH2 (ethylamine) and NH4+.',
  caption: 'The two steps of the reaction of a halogenoalkane with excess ammonia.' }];
