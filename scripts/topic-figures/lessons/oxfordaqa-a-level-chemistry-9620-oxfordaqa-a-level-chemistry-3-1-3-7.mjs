// OxfordAQA A-level Chemistry 9620 3.1.3.7 Forces between molecules: a hydrogen bond between two water molecules (notes checklist).
import { C, t, tc, rect, finish, lab, bond, lonePair } from './_oxa-chem-g1-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-3-7';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 380, '#ffffff', C.panelEdge, 2.5, 14));
  const oy = 300, ax = 210, bx = 560;
  // molecule A: O-H(a) pointing right along the axis, other H lower-left
  o.push(bond(ax, oy, ax + 90, oy, { gap1: 20, gap2: 18, w: 4 })); o.push(bond(ax, oy, ax - 70, oy + 55, { gap1: 20, gap2: 18, w: 4 }));
  lab(o, ax + 90, oy, 'H', { size: 22, r: 17 }); lab(o, ax - 70, oy + 55, 'H', { size: 22, r: 17 }); lab(o, ax, oy, 'O', { size: 26, r: 20 });
  o.push(lonePair(ax - 12, oy - 38, 'up', C.rust)); o.push(lonePair(ax - 50, oy - 18, 'up', C.rust));
  // molecule B
  o.push(bond(bx, oy, bx + 80, oy - 55, { gap1: 20, gap2: 18, w: 4 })); o.push(bond(bx, oy, bx + 80, oy + 55, { gap1: 20, gap2: 18, w: 4 }));
  lab(o, bx + 80, oy - 55, 'H', { size: 22, r: 17 }); lab(o, bx + 80, oy + 55, 'H', { size: 22, r: 17 }); lab(o, bx, oy, 'O', { size: 26, r: 20 });
  o.push(`<circle cx="${bx - 30}" cy="${oy - 7}" r="4.5" fill="${C.rust}"/><circle cx="${bx - 30}" cy="${oy + 7}" r="4.5" fill="${C.rust}"/>`);
  o.push(lonePair(bx + 6, oy - 40, 'up', C.rust));
  // dashed hydrogen bond from H(a) to the lone pair
  o.push(`<line x1="${ax + 110}" y1="${oy}" x2="${bx - 42}" y2="${oy}" stroke="${C.blue}" stroke-width="4" stroke-dasharray="9 7"/>`);
  o.push(tc((ax + 110 + bx - 42) / 2, oy - 22, 'hydrogen bond', { size: 18, weight: 700, fill: C.blue }));
  o.push(tc((ax + 110 + bx - 42) / 2, oy + 30, 'O–H···O close to 180°', { size: 15, fill: C.blue }));
  o.push(t(ax + 82, oy - 30, 'δ+', { size: 18, weight: 700, fill: C.rust }));
  o.push(t(ax + 8, oy + 52, 'δ−', { size: 18, weight: 700, fill: C.rust })); o.push(t(bx - 16, oy + 46, 'δ−', { size: 18, weight: 700, fill: C.rust }));
  o.push(tc(bx - 40, oy + 62, 'lone pair', { size: 15, weight: 700, fill: C.rust }));
  o.push(tc(ax, 410, 'H₂O', { size: 18, weight: 700 })); o.push(tc(bx + 20, 410, 'H₂O', { size: 18, weight: 700 }));
  o.push(t(70, 142, 'A hydrogen bond between two water molecules', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(tc(450, 460, 'In ice each H₂O forms four hydrogen bonds: two via its H atoms and two via its lone pairs.', { size: 15, fill: C.muted }));
  return finish(o, 490, 'Drawing a hydrogen bond', ['Show δ+ on the H, δ− on the O, a lone pair on the O of the second molecule, and a dashed line from the H to that lone pair.']);
}
export const figures = [{ name: '01-water-hydrogen-bond', after: '## Hydrogen bonding', svg: fig(),
  alt: 'Two water molecules. The hydrogen of the left molecule carries delta plus and the oxygens carry delta minus. A dashed line labelled hydrogen bond joins that hydrogen to a lone pair on the oxygen of the right molecule, with the O-H and the hydrogen bond in a straight line, close to 180 degrees.',
  caption: 'A hydrogen bond between two water molecules: δ+ H, a dashed line, and a lone pair on the oxygen of the second molecule.' }];
