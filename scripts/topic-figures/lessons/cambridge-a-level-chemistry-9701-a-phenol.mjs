// Figure for Cambridge A Level Chemistry 9701, Phenol: five reactions (equations in the notes).
import { C, finish, hubRows } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-phenol';
function fig() {
  const o = [];
  const y = hubRows(o, ['Phenol', 'C₆H₅OH'], [
    [['NaOH(aq)', 'phenol dissolves'], ['C₆H₅ONa + H₂O']],
    [['Na(s)', 'effervescence (H₂)'], ['2C₆H₅ONa + H₂']],
    [['C₆H₅N₂⁺ in NaOH(aq), cold', 'yellow-orange'], ['C₆H₅N=NC₆H₄OH', '(azo compound)']],
    [['dilute HNO₃, room temp.'], ['HOC₆H₄NO₂', '(2- and 4-isomers)']],
    [['Br₂(aq), room temp.', 'white precipitate'], ['C₆H₂Br₃OH + 3HBr']],
  ], { y0: 120, rh: 84, boxH: 66, hubW: 150, ax1: 230, ax2: 560, bx1: 572, bw: 278 });
  return finish(o, y + 4, 'Five reactions of phenol', ['Reactions (b) to (e) use balanced equations as in the notes, e.g. 2C₆H₅OH + 2Na → 2C₆H₅ONa + H₂. The ring is activated, so nitration and bromination need milder conditions than for benzene.']);
}
export const figures = [{ name: '01-five-reactions', after: '## The five reactions at a glance', svg: fig(),
  alt: 'Phenol C6H5OH reacts with NaOH(aq) to give C6H5ONa and water; with sodium to give C6H5ONa and hydrogen; with a diazonium ion in cold NaOH(aq) to give the azo compound C6H5N=NC6H4OH; with dilute nitric acid at room temperature to give HOC6H4NO2; and with bromine water to give C6H2Br3OH and 3HBr.',
  caption: 'Five reactions of phenol with their reagents, observations and products.' }];
