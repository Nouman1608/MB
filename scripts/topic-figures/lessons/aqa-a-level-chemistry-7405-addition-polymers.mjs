// Figure for AQA A-level Chemistry 7405, Addition polymers: monomer CH2=CHX to repeating unit.
import { C, t, tc, bond, lab, arrow, finish, pnl, dbond, rect } from './_aqa-chem-c02-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-addition-polymers';
function unit(o, x1, x2, y, dbl) {
  lab(o, x1, y, 'C'); lab(o, x2, y, 'C');
  o.push(dbl ? dbond(x1 + 16, y, x2 - 16, y) : bond(x1, y, x2, y, { gap1: 16, gap2: 16 }));
  for (const [x, yy, s, col] of [[x1 - 36, y - 48, 'H'], [x1 - 36, y + 48, 'H'], [x2 + 36, y - 48, 'H'], [x2 + 36, y + 48, 'X', C.rust]]) {
    const px = x === x1 - 36 ? x1 : x2;
    o.push(bond(px, y, x, yy, { gap1: 14, gap2: 14 })); lab(o, x, yy, s, { col: col || C.ink });
  }
}
function fig() {
  const o = []; pnl(o, 110, 400, 'Addition polymerisation: monomer CH₂=CHX');
  const y = 260;
  unit(o, 150, 270, y, true);
  o.push(tc(210, y + 120, 'monomer', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(arrow(345, y, 445, y, { w: 4 })); o.push(tc(395, y - 14, 'n', { size: 22, weight: 700, italic: true }));
  // repeating unit with brackets and extended bonds
  unit(o, 590, 710, y, false);
  o.push(`<path d="M545,${y - 78} L535,${y - 78} L535,${y + 78} L545,${y + 78}" fill="none" stroke="${C.ink}" stroke-width="3.5"/>`);
  o.push(`<path d="M755,${y - 78} L765,${y - 78} L765,${y + 78} L755,${y + 78}" fill="none" stroke="${C.ink}" stroke-width="3.5"/>`);
  o.push(`<line x1="510" y1="${y}" x2="574" y2="${y}" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>`);
  o.push(`<line x1="726" y1="${y}" x2="792" y2="${y}" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>`);
  o.push(t(772, y + 98, 'n', { size: 22, weight: 700, italic: true }));
  o.push(tc(650, y + 120, 'repeating unit (two backbone carbons)', { size: 17, weight: 700, fill: C.tealDark }));
  // key
  o.push(rect(70, 396, 760, 100, C.tealLight, C.tealDark, 2, 10));
  o.push(t(90, 428, 'X = H', { size: 17, weight: 700, fill: C.rust })); o.push(t(190, 428, 'ethene, poly(ethene)', { size: 17 }));
  o.push(t(90, 458, 'X = CH₃', { size: 17, weight: 700, fill: C.rust })); o.push(t(190, 458, 'propene, poly(propene)', { size: 17 }));
  o.push(t(90, 488, 'X = Cl', { size: 17, weight: 700, fill: C.rust })); o.push(t(190, 488, 'chloroethene, poly(chloroethene), PVC', { size: 17 }));
  return finish(o, 510, 'From monomer to repeating unit', ['The C=C opens and becomes a single bond in the chain. Nothing else forms, so the atom economy is 100 %. The polymer is named poly( monomer name ).']);
}
export const figures = [{ name: '01-monomer-to-repeating-unit', after: '## How addition polymerisation works', svg: fig(),
  alt: 'n CH2=CHX forms the polymer with repeating unit -[CH2-CHX]n-. The monomer has a C=C double bond with two hydrogens on one carbon and H and X on the other. In the repeating unit the carbons are joined by a single bond inside brackets with bonds extending out through both brackets and n outside. A key gives X as H for ethene, CH3 for propene and Cl for chloroethene (PVC).',
  caption: 'Addition polymerisation: the C=C opens to a C–C single bond; X = H, CH₃ or Cl gives poly(ethene), poly(propene) or PVC.' }];
