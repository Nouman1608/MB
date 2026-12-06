// Figure for Cambridge A Level Chemistry 9701, Alcohols: two routes to an ester compared (notes table).
import { C, t, tc, bx, finish, rect } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-alcohols';
function fig() {
  const o = [];
  const cols = [['Alcohol + carboxylic acid', ['catalyst: conc. H₂SO₄', 'heat under reflux', 'reversible (⇌)', 'by-product: H₂O', 'yield limited by equilibrium'], '#fbf1d2', C.olive],
    ['Alcohol + acyl chloride', ['no catalyst', 'room temperature', 'not reversible (→)', 'by-product: HCl', 'high yield'], C.tealLight, C.tealDark]];
  cols.forEach((c, i) => {
    const x = 50 + i * 410;
    o.push(rect(x, 110, 390, 300, c[2], c[3], 3, 14));
    o.push(tc(x + 195, 152, c[0], { size: 21, weight: 700, fill: c[3] }));
    c[1].forEach((l, k) => { o.push(tc(x + 195, 204 + k * 44, l, { size: 18 })); if (k < 4) o.push(`<line x1="${x + 40}" y1="${204 + k * 44 + 18}" x2="${x + 350}" y2="${204 + k * 44 + 18}" stroke="${C.panelEdge}" stroke-width="1.5"/>`); });
  });
  return finish(o, 412, 'Two routes to an ester compared', ['With an acyl chloride: CH₃COCl + CH₃CH₂OH → CH₃COOCH₂CH₃ + HCl, fast and exothermic. Keep the glassware dry: water hydrolyses the acyl chloride.']);
}
export const figures = [{ name: '01-two-routes', after: '## Comparing the two routes to an ester', svg: fig(),
  alt: 'Two columns comparing routes to an ester. Alcohol plus carboxylic acid: conc. H2SO4 catalyst, heat under reflux, reversible, by-product H2O, yield limited by equilibrium. Alcohol plus acyl chloride: no catalyst, room temperature, not reversible, by-product HCl, high yield.',
  caption: 'Two routes to an ester: the carboxylic acid route is reversible and slow; the acyl chloride route is room temperature and goes to completion.' }];
