// Figure for Cambridge A Level Chemistry 9701, Amides: hydrolysis (acid, alkali) and reduction of CH3CONHCH3 (all printed in the notes).
import { C, finish, hubRows } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-amides';
function fig() {
  const o = [];
  const y = hubRows(o, ['N-methyl-', 'ethanamide', 'CH₃CONHCH₃'], [
    [['aqueous HCl', 'heat under reflux'], ['CH₃COOH', '+ CH₃NH₃⁺Cl⁻']],
    [['aqueous NaOH', 'heat under reflux'], ['CH₃COONa', '+ CH₃NH₂']],
  ], { y0: 110, rh: 100, boxH: 80 });
  // reduction of the general amide, as printed in the notes
  return finish(o, y + 10, 'Amide hydrolysis: acid or alkali', ['Rule: acid protonates the nitrogen product; alkali deprotonates the acid product. Hydrolysis splits the molecule at the C–N bond. (Reduction with LiAlH₄ does not split it: RCONHR′ + 4[H] → RCH₂NHR′ + H₂O.)']);
}
export const figures = [{ name: '01-hydrolysis', after: '## Hydrolysis', svg: fig(),
  alt: 'N-methylethanamide CH3CONHCH3 heated under reflux with aqueous HCl gives CH3COOH and CH3NH3+ Cl-; heated under reflux with aqueous NaOH it gives CH3COONa and CH3NH2.',
  caption: 'Hydrolysis of CH₃CONHCH₃ under reflux: acid gives the carboxylic acid and an ammonium salt; alkali gives the carboxylate salt and the amine.' }];
