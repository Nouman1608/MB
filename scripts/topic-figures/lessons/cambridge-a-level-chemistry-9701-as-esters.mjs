// Figure for Cambridge A Level Chemistry 9701 (AS), Esters: making and hydrolysing ethyl propanoate (notes).
import { C, finish, rows3 } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-esters';
function fig() {
  const o = [];
  const y = rows3(o, [
    [['CH₃CH₂COOH + CH₃CH₂OH', 'propanoic acid + ethanol'], ['conc. H₂SO₄, heat under reflux', 'reversible'], ['CH₃CH₂COOCH₂CH₃ + H₂O', 'ethyl propanoate + water']],
    [['CH₃CH₂COOCH₂CH₃ + H₂O', 'ethyl propanoate'], ['dilute HCl or H₂SO₄ (catalyst)', 'heat under reflux; reversible'], ['CH₃CH₂COOH + CH₃CH₂OH', 'propanoic acid + ethanol']],
    [['CH₃CH₂COOCH₂CH₃ + NaOH', 'ethyl propanoate'], ['dilute NaOH(aq) (reactant)', 'heat under reflux; complete'], ['CH₃CH₂COONa + CH₃CH₂OH', 'sodium propanoate + ethanol']],
  ], { y0: 110, rh: 105, boxH: 80, size: 16, lw: 280, ax1: 342, ax2: 560, rx: 572, rw: 278 });
  return finish(o, y, 'Making and hydrolysing an ester', ['Alkaline hydrolysis gives the carboxylate salt; acidify with a strong acid such as HCl to obtain the carboxylic acid. Esterification is a condensation reaction, so water is formed.']);
}
export const figures = [{ name: '01-hydrolysis', after: '## Hydrolysis: the reverse reaction', svg: fig(),
  alt: 'Propanoic acid and ethanol with concentrated sulfuric acid under reflux form ethyl propanoate and water reversibly. Ethyl propanoate with dilute acid under reflux gives propanoic acid and ethanol reversibly. Ethyl propanoate with dilute NaOH under reflux gives sodium propanoate and ethanol, going to completion.',
  caption: 'Esterification and the two hydrolyses of ethyl propanoate: acid (reversible) and alkali (complete).' }];
