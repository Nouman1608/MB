// Figure for AQA A-level Chemistry 7405, Structure, bonding and reactivity of alkenes: sigma and pi bonds in ethene.
import { C, t, tc, rect, finish, atomAt, bond, lines, card } from './_aqa-chem-c04-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-structure-bonding-and-reactivity-alkenes';
function fig() {
  const o = [];
  card(o, 50, 110, 800, 330, 'Ethene, C₂H₄: one σ bond and one π bond in C=C', '#ffffff', C.tealDark);
  const [x1, x2, y] = [250, 370, 300];
  // pi electron density above and below the plane (drawn first so atoms sit on top)
  o.push(`<ellipse cx="310" cy="${y - 52}" rx="62" ry="28" fill="#b9cfe9" fill-opacity="0.75" stroke="${C.blue}" stroke-width="2.5"/>`);
  o.push(`<ellipse cx="310" cy="${y + 52}" rx="62" ry="28" fill="#b9cfe9" fill-opacity="0.75" stroke="${C.blue}" stroke-width="2.5"/>`);
  o.push(tc(310, y - 45, 'π', { size: 22, weight: 700, fill: C.blue })); o.push(tc(310, y + 59, 'π', { size: 22, weight: 700, fill: C.blue }));
  // sigma framework
  o.push(bond(x1, y, x2, y, { gap1: 16, gap2: 16, w: 4 }));
  for (const [cx, sgn] of [[x1, -1], [x2, 1]]) for (const s of [-1, 1]) {
    const hx = cx + sgn * 60, hy = y + s * 104;
    o.push(bond(cx, y, hx, hy, { gap1: 16, gap2: 14, w: 3.5 }));
    atomAt(o, hx, hy, 'H', { r: 14, size: 17 });
  }
  atomAt(o, x1, y, 'C', { r: 17, fill: C.mustard, size: 19 }); atomAt(o, x2, y, 'C', { r: 17, fill: C.mustard, size: 19 });
  o.push(tc(213, y + 6, '120°', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(tc(407, y + 6, '120°', { size: 16, weight: 700, fill: C.tealDark }));
  // key
  let yy = 190;
  yy = lines(o, 520, yy, [['σ bonds (dark lines)', { weight: 700, fill: C.tealDark }], 'Five in ethene: four C–H and one C–C. Each carbon of the double bond has three σ bonds and no lone pairs, so it is trigonal planar, about 120°.'], 310, { size: 16, lh: 1.35 }) + 14;
  yy = lines(o, 520, yy, [['π bond (blue lobes)', { weight: 700, fill: C.blue }], 'Sideways overlap of p orbitals. The electron density lies above and below the plane, which holds all six atoms.'], 310, { size: 16, lh: 1.35 });
  return finish(o, 440, 'Structure of the double bond', ['C=C is one σ bond plus one π bond. The π electrons are above and below the plane, exposed and less tightly held, so they attract electrophiles; rotation about C=C would break the π bond.']);
}
export const figures = [{
  name: '01-sigma-and-pi-in-ethene', after: '## What the double bond is made of', svg: fig(),
  alt: 'Ethene drawn flat with each carbon bonded to two hydrogens at about 120 degrees. A dark line is the sigma bond between the carbons and blue lobes above and below the plane are the pi bond. Ethene has 5 sigma bonds and 1 pi bond; the pi electron density lies above and below the plane.',
  caption: 'Ethene: five σ bonds and one π bond; the π electron density lies above and below the plane of the molecule.' }];
