// Figure for Cambridge A Level Chemistry 9701 (AS), Enthalpy change: bond-energy cycle for H2 + Cl2 -> 2HCl (notes data).
import { C, t, tc, lvl, varrow, finish, dline } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-enthalpy-change';
function fig() {
  const o = [];
  const Y = (v) => 340 - v * 0.25; // kJ mol-1 drawn to scale
  lvl(o, 100, 360, Y(0)); lvl(o, 320, 630, Y(678)); lvl(o, 590, 840, Y(-184));
  o.push(t(105, Y(0) - 14, 'H₂(g) + Cl₂(g)', { size: 17, weight: 700 }));
  o.push(t(325, Y(678) - 14, '2H(g) + 2Cl(g)', { size: 17, weight: 700 }));
  o.push(t(595, Y(-184) + 28, '2HCl(g)', { size: 17, weight: 700 }));
  varrow(o, 340, Y(0) - 3, Y(678) + 3, ['bonds broken', '436 + 242 = +678'], { color: C.rust, size: 15.5, side: 'left' });
  varrow(o, 610, Y(678) + 3, Y(-184) - 3, ['bonds formed', '2 × 431 = −862'], { color: C.tealDark, size: 15.5, side: 'right' });
  o.push(dline(100, Y(-184), 590, Y(-184)));
  varrow(o, 200, Y(0) + 3, Y(-184) - 3, ['ΔH = −184'], { color: C.ink, size: 16, side: 'right' });
  return finish(o, Y(-184) + 100, 'Bond energies: H₂ + Cl₂ → 2HCl', ['ΔH = Σ(bonds broken) − Σ(bonds formed) = 678 − 862 = −184 kJ mol⁻¹. Breaking bonds is endothermic; making bonds is exothermic. Heights drawn to scale.']);
}
export const figures = [{ name: '01-bond-energy-cycle', after: '## Bond breaking and bond making', svg: fig(),
  alt: 'Energy diagram for H2 plus Cl2 giving 2HCl. Breaking bonds costs 436 plus 242 equals 678 kJ to reach 2H plus 2Cl atoms; forming 2 H-Cl bonds releases 2 times 431 equals 862 kJ. The overall enthalpy change is minus 184 kJ per mole.',
  caption: 'Bond-energy cycle for H₂ + Cl₂ → 2HCl: +678 to break bonds, −862 to make them, ΔH = −184 kJ mol⁻¹.' }];
