// Figure for AQA A-level Chemistry 7405, Forces between molecules: hydrogen bond between two water molecules and boiling points.
import { C, t, tc, rect, line, dash, finish, lab, bond, lonePair } from './_aqa-chem-c02-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-forces-between-molecules';
function fig() {
  const o = [];
  // left panel: hydrogen bond
  o.push(rect(50, 110, 420, 470, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 146, 'Hydrogen bond in water', { size: 18, weight: 700, fill: C.tealDark }));
  const y = 290, xa = 120, xh = 200, xb = 340;
  lab(o, xa, y, 'O', { size: 26, r: 19 }); lab(o, xh, y, 'H', { size: 26, r: 19 });
  o.push(bond(xa, y, xh, y, { gap1: 19, gap2: 19 }));
  lab(o, xa - 28, y + 62, 'H', { size: 26, r: 19 }); o.push(bond(xa, y, xa - 28, y + 62, { gap1: 19, gap2: 19 }));
  lab(o, xb, y, 'O', { size: 26, r: 19 });
  lab(o, xb - 28, y + 62, 'H', { size: 26, r: 19 }); lab(o, xb + 36, y + 62, 'H', { size: 26, r: 19 });
  o.push(bond(xb, y, xb - 28, y + 62, { gap1: 19, gap2: 19 })); o.push(bond(xb, y, xb + 36, y + 62, { gap1: 19, gap2: 19 }));
  o.push(lonePair(xb - 28, y - 10, 'left'));
  o.push(bond(xh + 19, y, xb - 40, y, { dashed: true, col: C.rust, w: 4 }));
  o.push(tc(xh, y - 34, 'δ+', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(tc(xa, y - 34, 'δ−', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(tc(xb, y - 34, 'δ−', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(tc(235, y + 44, 'hydrogen bond', { size: 16, weight: 700, fill: C.rust }));
  o.push(tc(xb - 48, y - 24, 'lone pair', { size: 14, fill: C.muted }));
  const txt = ['H bonded to N, O or F attracts a lone', 'pair on N, O or F of another molecule.', 'The three atoms lie in a straight line.', 'Water: up to four hydrogen bonds', 'per molecule.'];
  txt.forEach((s, i) => o.push(t(70, 420 + i * 24, s, { size: 17 })));
  // right panel: bar chart
  o.push(rect(490, 110, 360, 470, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(510, 146, 'Boiling points / °C', { size: 18, weight: 700, fill: C.tealDark }));
  const z = 330, k = 1.0;
  const bars = [['HCl', -85, false], ['HF', 20, true], ['H₂S', -60, false], ['H₂O', 100, true]];
  o.push(line(500, z, 840, z, C.ink, 2));
  o.push(t(504, z - 6, '0', { size: 14, fill: C.muted }));
  bars.forEach(([n, v, hb], i) => {
    const x = 535 + i * 78, h = Math.abs(v) * k, top = v > 0 ? z - h : z;
    o.push(rect(x, top, 52, h, hb ? '#f3d9c8' : C.tealLight, hb ? C.rust : C.tealDark, 3, 3));
    o.push(tc(x + 26, v > 0 ? top - 8 : top + h + 22, String(v).replace('-', '−'), { size: 17, weight: 700 }));
    o.push(tc(x + 26, 490, n, { size: 18, weight: 700 }));
  });
  o.push(rect(510, 505, 20, 20, '#f3d9c8', C.rust, 3, 3)); o.push(t(538, 522, 'hydrogen bonding', { size: 16 }));
  o.push(rect(510, 535, 20, 20, C.tealLight, C.tealDark, 3, 3)); o.push(t(538, 552, 'no hydrogen bonding', { size: 16 }));
  return finish(o, 580, 'Hydrogen bonding raises boiling points', ['Boiling a molecular substance overcomes intermolecular forces only; the covalent bonds stay intact. HF boils higher than HCl, and H₂O higher than H₂S, because of hydrogen bonding.']);
}
export const figures = [{
  name: '01-hydrogen-bond-boiling-points', after: '## Boiling points and melting points', svg: fig(),
  alt: 'Left: two water molecules joined by a hydrogen bond drawn as a dotted line from a delta-plus hydrogen on one molecule to a lone pair on the delta-minus oxygen of the other, with the three atoms in a straight line. Right: bar chart of boiling points in degrees Celsius: HCl minus 85, HF 20, H2S minus 60, H2O 100, with HF and H2O (hydrogen bonding) highlighted.',
  caption: 'A hydrogen bond (O–H···O in a straight line) and the boiling points of HCl −85, HF 20, H₂S −60 and H₂O 100 °C.' }];
