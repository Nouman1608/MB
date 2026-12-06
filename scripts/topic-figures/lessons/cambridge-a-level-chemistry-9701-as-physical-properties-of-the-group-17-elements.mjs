// Figure for Cambridge A Level Chemistry 9701 (AS), 11.1 Group 17 physical properties: state, colour and volatility data (notes).
import { C, bx, harrow, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-physical-properties-of-the-group-17-elements';
function fig() {
  const o = [];
  const cols = [['Cl₂', 'gas', 'pale yellow-green', '34 electrons', 'm.p. −101 °C', 'b.p. −34 °C', '#e4efd3'], ['Br₂', 'liquid', 'dark red-brown', '70 electrons', 'm.p. −7 °C', 'b.p. 59 °C', '#f3dccd'], ['I₂', 'solid', 'shiny grey-black', '106 electrons', 'm.p. 114 °C', 'b.p. 184 °C', '#dcd9e6']];
  cols.forEach((c, i) => bx(o, 50 + i * 275, 115, 250, 205, c.slice(0, 6), { size: 17, fill: c[6], edge: C.ink }));
  harrow(o, 60, 840, 365, ['volatility decreases; colour darkens'], { color: C.rust, size: 17 });
  return finish(o, 400, 'Group 17: Cl₂, Br₂ and I₂', ['Simple molecular: melting and boiling overcome forces between molecules only. More electrons give stronger instantaneous dipole-induced dipole forces, so the boiling and melting points rise down the group.']);
}
export const figures = [{ name: '01-volatility', after: '## Volatility', svg: fig(),
  alt: 'Cl2: gas, pale yellow-green, 34 electrons, melting point -101 and boiling point -34 degrees Celsius. Br2: liquid, dark red-brown, 70 electrons, -7 and 59. I2: solid, shiny grey-black, 106 electrons, 114 and 184. An arrow shows volatility decreasing and colour darkening down the group.',
  caption: 'State, colour and melting and boiling points of Cl₂, Br₂ and I₂ against number of electrons.' }];
