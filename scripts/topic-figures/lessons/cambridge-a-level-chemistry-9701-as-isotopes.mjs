// Figure for Cambridge A Level Chemistry 9701 (AS), Isotopes: protons, neutrons and electrons of named isotopes (notes table).
import { C, t, tc, bx, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-isotopes';
function fig() {
  const o = [];
  const grp = [['hydrogen', [['¹H', 1, 0, 1], ['²H (D)', 1, 1, 1], ['³H (T)', 1, 2, 1]]], ['carbon', [['¹²C', 6, 6, 6], ['¹³C', 6, 7, 6], ['¹⁴C', 6, 8, 6]]], ['chlorine', [['³⁵Cl', 17, 18, 17], ['³⁷Cl', 17, 20, 17]]]];
  grp.forEach(([el, is], r) => {
    const y = 110 + r * 120;
    o.push(t(50, y + 54, el, { size: 20, weight: 700, fill: C.tealDark }));
    is.forEach(([n, p, nn, e], j) => bx(o, 190 + j * 220, y, 200, 90, [n, `${p} p, ${nn} n`, `${e} e⁻ (atom)`], { size: 17, fill: r === 0 ? '#fbf1d2' : r === 1 ? C.tealLight : '#d9e4f3', edge: [C.olive, C.tealDark, C.blue][r] }));
  });
  return finish(o, 470, 'Isotopes: same protons, different neutrons', ['Neutrons = mass number − proton number. Isotopes of an element have the same number of protons (and electrons in the atom), so the same chemical properties, but different masses.']);
}
export const figures = [{ name: '01-isotope-table', after: '## Reading and writing the notation', svg: fig(),
  alt: 'Isotopes: hydrogen-1 (1 proton, 0 neutrons), hydrogen-2 (1, 1), hydrogen-3 (1, 2); carbon-12 (6 protons, 6 neutrons), carbon-13 (6, 7), carbon-14 (6, 8); chlorine-35 (17 protons, 18 neutrons), chlorine-37 (17, 20). Each atom has as many electrons as protons.',
  caption: 'Protons, neutrons and electrons for the isotopes of hydrogen, carbon and chlorine.' }];
