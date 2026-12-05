// Figure for AQA A-level Chemistry 7405, Bond polarity: polar bonds in CO2 (dipoles cancel) and H2O (dipoles do not cancel).
import { C, t, tc, bond, lab, arrow, finish, pnl, dbond } from './_aqa-chem-c02-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-bond-polarity';
function fig() {
  const o = []; pnl(o, 110, 410, '', 50, 800);
  o.push(`<line x1="450" y1="130" x2="450" y2="500" stroke="${C.panelEdge}" stroke-width="2.5"/>`);
  // CO2
  o.push(t(70, 146, 'CO₂: linear, symmetrical', { size: 20, weight: 700, fill: C.tealDark }));
  const y = 290;
  lab(o, 130, y, 'O'); lab(o, 250, y, 'C'); lab(o, 370, y, 'O');
  o.push(dbond(146, y, 234, y)); o.push(dbond(266, y, 354, y));
  o.push(tc(130, y - 34, 'δ−', { size: 17, weight: 700, fill: C.tealDark })); o.push(tc(370, y - 34, 'δ−', { size: 17, weight: 700, fill: C.tealDark })); o.push(tc(250, y - 34, 'δ+', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(arrow(215, y + 50, 150, y + 50, { w: 3.5, color: C.rust, marker: 'ahR' })); o.push(arrow(285, y + 50, 350, y + 50, { w: 3.5, color: C.rust, marker: 'ahR' }));
  o.push(tc(250, y + 100, 'Equal and opposite pulls cancel:', { size: 16, weight: 700 }));
  o.push(tc(250, y + 124, 'no permanent dipole', { size: 16, weight: 700, fill: C.rust }));
  o.push(tc(250, y + 158, 'Pauling: C 2.5, O 3.5', { size: 15, fill: C.muted }));
  // H2O
  o.push(t(470, 146, 'H₂O: bent', { size: 20, weight: 700, fill: C.tealDark }));
  const ox = 650, oy = 250;
  lab(o, ox, oy, 'O'); lab(o, ox - 70, oy + 75, 'H'); lab(o, ox + 70, oy + 75, 'H');
  o.push(bond(ox, oy, ox - 70, oy + 75, { gap1: 18, gap2: 18 })); o.push(bond(ox, oy, ox + 70, oy + 75, { gap1: 18, gap2: 18 }));
  o.push(tc(ox, oy - 28, 'δ−', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(tc(ox - 108, oy + 82, 'δ+', { size: 17, weight: 700, fill: C.tealDark })); o.push(tc(ox + 108, oy + 82, 'δ+', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(arrow(ox - 68, oy + 51, ox - 40, oy + 15, { w: 3.5, color: C.rust, marker: 'ahR' })); o.push(arrow(ox + 68, oy + 51, ox + 40, oy + 15, { w: 3.5, color: C.rust, marker: 'ahR' }));
  o.push(tc(ox, y + 100, 'Pulls do not cancel:', { size: 16, weight: 700 }));
  o.push(tc(ox, y + 124, 'permanent dipole', { size: 16, weight: 700, fill: C.rust }));
  o.push(tc(ox, y + 158, 'Pauling: O 3.5, H 2.1', { size: 15, fill: C.muted }));
  return finish(o, 520, 'Polar bonds, but not always a polar molecule', ['Arrows point towards the more electronegative atom (δ−). A molecule has a permanent dipole only if the bond pulls do not cancel by symmetry.']);
}
export const figures = [{ name: '01-co2-vs-h2o-dipoles', after: '### Worked example 4: molecules with polar bonds but no permanent dipole', svg: fig(),
  alt: 'Left: linear CO2 with delta-minus on each oxygen and delta-plus on carbon; the two equal bond pulls point in opposite directions and cancel, so there is no permanent dipole. Right: bent H2O with delta-minus on oxygen and delta-plus on each hydrogen; the pulls do not cancel, so the molecule has a permanent dipole. Electronegativities (Pauling): C 2.5, O 3.5, H 2.1.',
  caption: 'CO₂ has polar bonds but no permanent dipole (pulls cancel); bent H₂O has a permanent dipole.' }];
