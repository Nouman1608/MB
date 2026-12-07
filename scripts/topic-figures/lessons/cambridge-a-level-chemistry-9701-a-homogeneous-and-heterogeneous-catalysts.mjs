// Figure for Cambridge A Level Chemistry 9701, Homogeneous and heterogeneous catalysts: energy profiles (qualitative, as described in the notes).
import { C, t, tc, arrow, finish, path } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-homogeneous-and-heterogeneous-catalysts';
function fig() {
  const o = [];
  const yR = 330, yP = 400, x0 = 110, x1 = 780;
  o.push(arrow(x0, 460, x0, 120, { w: 3 })); o.push(arrow(x0, 460, x1 + 40, 460, { w: 3 }));
  o.push(`<text x="70" y="290" font-size="16" font-weight="700" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 70 290)">energy</text>`);
  o.push(tc(450, 492, 'progress of reaction', { size: 17, weight: 700 }));
  // uncatalysed: one high peak
  o.push(path(`M${x0 + 10},${yR} L230,${yR} C320,${yR} 340,150 450,150 C560,150 580,${yP} 670,${yP} L${x1},${yP}`, { stroke: C.rust, w: 4.5 }));
  // catalysed: two lower peaks with a dip (intermediate)
  o.push(path(`M${x0 + 10},${yR} L230,${yR} C290,${yR} 320,235 370,235 C420,235 430,290 450,290 C470,290 480,235 530,235 C590,235 610,${yP} 670,${yP} L${x1},${yP}`, { stroke: C.tealDark, w: 4.5 }));
  o.push(t(150, yR - 12, 'reactants', { size: 17, weight: 700 })); o.push(t(700, yP - 12, 'products', { size: 17, weight: 700, anchor: 'start' }));
  o.push(`<line x1="560" y1="140" x2="610" y2="140" stroke="${C.rust}" stroke-width="4.5"/>`); o.push(t(620, 146, 'uncatalysed: one high peak', { size: 16, weight: 700, fill: C.rust }));
  o.push(`<line x1="560" y1="172" x2="610" y2="172" stroke="${C.tealDark}" stroke-width="4.5"/>`); o.push(t(620, 178, 'catalysed: two lower peaks', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(tc(450, 318, 'intermediate', { size: 16, fill: C.tealDark })); 
  return finish(o, 500, 'Energy profiles with and without a catalyst', ['A catalyst provides an alternative pathway with lower activation energy. The reactant and product levels are unchanged, so ΔH is unchanged. A two-step homogeneous route has two lower peaks with an intermediate in the dip between them.']);
}
export const figures = [{ name: '01-catalyst-profiles', after: '## Homogeneous catalysis: used, then reformed', svg: fig(),
  alt: 'Energy profile. Reactants and products are at the same levels for both routes. The uncatalysed route has one high peak. The catalysed two-step route has two lower peaks with an intermediate in the dip between them.',
  caption: 'A catalyst gives a route with lower peaks; reactant and product levels, and so ΔH, are unchanged.' }];
