// Figure for Cambridge A Level Chemistry 9701 (AS), Characteristic organic reactions: homolytic and heterolytic fission (notes).
import { C, finish, rows3 } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-characteristic-organic-reactions';
function fig() {
  const o = [];
  const y = rows3(o, [
    [['Cl–Cl'], ['homolytic fission', 'each atom keeps one electron'], ['Cl• + Cl•', 'two free radicals']],
    [['C₂H₅–Br'], ['heterolytic fission', 'one atom keeps both electrons'], ['C₂H₅⁺ + Br⁻', 'two ions']],
  ], { y0: 120, rh: 110, boxH: 80, size: 20 });
  return finish(o, y, 'Two ways a covalent bond can break', ['A free radical is a species with an unpaired electron. Radicals are made in the initiation step of a chain reaction; ions form when a bond breaks heterolytically.']);
}
export const figures = [{ name: '01-bond-fission', after: '## How bonds break', svg: fig(),
  alt: 'Homolytic fission of Cl-Cl gives two chlorine free radicals, each atom keeping one electron. Heterolytic fission of C2H5-Br gives C2H5+ and Br-, one atom keeping both electrons.',
  caption: 'Homolytic fission gives two radicals; heterolytic fission gives two ions.' }];
