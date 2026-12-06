// OxfordAQA A-level Chemistry 9620 3.1.3.5 Shapes of simple molecules and ions: four electron pairs, 109.5, 107, 104.5 degrees.
import { C, t, tc, rect, finish, lab, bond, wedge, hash, lonePair } from './_oxa-chem-g1-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-3-5';
function mol(o, cx, cy, centre, kind) {
  const L = [[-62, 42], [0, -72], [62, 42], [0, 74]];
  const H = (dx, dy) => lab(o, cx + dx, cy + dy, 'H', { size: 22, r: 16 });
  if (kind === 'tet') {
    o.push(bond(cx, cy, cx - 62, cy + 42, { gap1: 18, gap2: 16, w: 4 })); o.push(bond(cx, cy, cx, cy - 72, { gap1: 18, gap2: 16, w: 4 }));
    o.push(wedge(cx + 16, cy + 8, cx + 62, cy + 42, 9)); o.push(hash(cx + 6, cy + 18, cx + 8, cy + 74, 8));
    [[-62, 42], [0, -72], [62, 42], [8, 74]].forEach(([a, b]) => H(a, b));
  } else if (kind === 'pyr') {
    o.push(bond(cx, cy, cx - 62, cy + 42, { gap1: 18, gap2: 16, w: 4 }));
    o.push(wedge(cx + 16, cy + 8, cx + 62, cy + 42, 9)); o.push(hash(cx + 6, cy + 18, cx + 8, cy + 74, 8));
    [[-62, 42], [62, 42], [8, 74]].forEach(([a, b]) => H(a, b));
    o.push(lonePair(cx, cy - 36, 'up', C.rust));
  } else {
    o.push(bond(cx, cy, cx - 62, cy + 42, { gap1: 18, gap2: 16, w: 4 })); o.push(bond(cx, cy, cx + 62, cy + 42, { gap1: 18, gap2: 16, w: 4 }));
    [[-62, 42], [62, 42]].forEach(([a, b]) => H(a, b));
    o.push(lonePair(cx - 24, cy - 30, 'up', C.rust)); o.push(lonePair(cx + 24, cy - 30, 'up', C.rust));
  }
  lab(o, cx, cy, centre, { size: 26, r: 20 });
}
function fig() {
  const o = [];
  const cols = [[190, 'N', 'tet', 'Tetrahedral', '109.5°', '4 bonding : 0 lone', 'NH₄⁺'], [450, 'N', 'pyr', 'Pyramidal', '107°', '3 bonding : 1 lone', 'NH₃'], [710, 'O', 'bent', 'Bent', '104.5°', '2 bonding : 2 lone', 'H₂O']];
  o.push(rect(50, 110, 800, 400, '#ffffff', C.panelEdge, 2.5, 14));
  cols.forEach(([cx, c, k, nm, ang, ratio, ex]) => {
    mol(o, cx, 270, c, k);
    o.push(tc(cx, 398, nm, { size: 20, weight: 700, fill: C.tealDark })); o.push(tc(cx, 426, ang, { size: 22, weight: 700, fill: C.rust }));
    o.push(tc(cx, 452, ratio, { size: 15 })); o.push(tc(cx, 478, ex, { size: 18, weight: 700 }));
  });
  o.push(t(70, 142, 'Four electron pairs: lone pairs squeeze the bond angle', { size: 18, weight: 700, fill: C.tealDark }));
  return finish(o, 510, 'Lone pairs reduce bond angles', ['Repulsion order: lone–lone > lone–bond > bond–bond. Each lone pair closes the angle by about 2.5°. The shape is named from the positions of the atoms, not the lone pairs.']);
}
export const figures = [{ name: '01-four-pairs-bond-angles', after: '## The shapes you need', svg: fig(),
  alt: 'Three molecules each with four electron pairs. NH4+ has four bonding pairs and no lone pair and is tetrahedral with bond angle 109.5 degrees. NH3 has three bonding pairs and one lone pair and is pyramidal with angle 107 degrees. H2O has two bonding pairs and two lone pairs and is bent with angle 104.5 degrees. Lone pairs are drawn as pairs of dots.',
  caption: 'Four electron pairs: NH₄⁺ 109.5° (tetrahedral), NH₃ 107° (pyramidal), H₂O 104.5° (bent).' }];
