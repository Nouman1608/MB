// Figure for Cambridge A Level Chemistry 9701 (AS), Carboxylic acids: route map (notes).
import { C, finish, rows3 } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-carboxylic-acids';
function fig() {
  const o = [];
  const y = rows3(o, [
    [['primary alcohol'], ['acidified K₂Cr₂O₇,', 'heat under reflux'], ['carboxylic acid', 'same number of carbons']],
    [['nitrile (from KCN + halogenoalkane)'], ['dilute acid, heat'], ['carboxylic acid', 'one more C than the halogenoalkane']],
    [['ester'], ['dilute NaOH, heat;', 'then dilute HCl'], ['carboxylic acid', '+ alcohol']],
    [['carboxylic acid'], ['LiAlH₄ in dry ether'], ['primary alcohol']],
    [['carboxylic acid'], ['alcohol, conc. H₂SO₄,', 'heat'], ['ester + H₂O', '(reversible)']],
  ], { y0: 108, rh: 82, boxH: 64, lw: 290, ax1: 352, ax2: 560, rx: 572, rw: 278 });
  return finish(o, y, 'Route map around carboxylic acids', ['Dichromate goes orange to green; manganate(VII) purple to colourless. Carboxylic acids also give CO₂ with carbonates and H₂ with reactive metals.']);
}
export const figures = [{ name: '01-route-map', after: '## Choosing a route', svg: fig(),
  alt: 'Route map: primary alcohol with acidified K2Cr2O7 under reflux gives a carboxylic acid with the same number of carbons; a nitrile with dilute acid and heat gives a carboxylic acid; an ester with dilute NaOH and heat then dilute HCl gives a carboxylic acid and an alcohol; a carboxylic acid with LiAlH4 gives a primary alcohol; a carboxylic acid with an alcohol and concentrated H2SO4 gives an ester and water.',
  caption: 'Routes to and from carboxylic acids, with reagents and conditions.' }];
