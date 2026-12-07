// Figure for Cambridge A Level Chemistry 9701, Lattice energy and Born-Haber cycles: CaO cycle (data in the notes).
import { C, t, tc, arrow, finish, lvl } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-lattice-energy-and-born-haber-cycles';
function fig() {
  const o = [];
  const k = 400 / 3458, Y = (E) => Math.round(160 + (2823 - E) * k);
  const L = [
    [0, 'Ca(s) +', '½O₂(g)', '', ''], [178, 'Ca(g) +', '½O₂(g)', 'ΔH~at~(Ca)', '+178'], [768, 'Ca⁺(g) +', '½O₂(g) + e⁻', 'IE₁', '+590'],
    [1918, 'Ca²⁺(g) +', '½O₂(g) + 2e⁻', 'IE₂', '+1150'], [2166, 'Ca²⁺(g) +', 'O(g) + 2e⁻', 'ΔH~at~(O)', '+248'], [2025, 'Ca²⁺(g) +', 'O⁻(g) + e⁻', 'EA₁', '−141'],
    [2823, 'Ca²⁺(g) +', 'O²⁻(g)', 'EA₂', '+798'],
  ];
  const cx = (i) => 85 + i * 105;
  L.forEach((l, i) => {
    lvl(o, cx(i) - 38, cx(i) + 38, Y(l[0]), C.tealDark, 6);
    o.push(tc(cx(i), Y(l[0]) + 24, l[1], { size: 13.5, weight: 700 })); o.push(tc(cx(i), Y(l[0]) + 41, l[2], { size: 13.5, weight: 700 }));
    if (i > 0) {
      const up = l[0] > L[i - 1][0], col = up ? C.rust : C.blue;
      o.push(tc(cx(i), Y(l[0]) - 36, l[3], { size: 14.5, fill: C.muted })); o.push(tc(cx(i), Y(l[0]) - 14, l[4], { size: 19, weight: 700, fill: col }));
      const xm = cx(i) - 52;
      { const y1 = Y(L[i - 1][0]), y2 = Y(l[0]), d = y2 < y1 ? -1 : 1, hb = y2 - d * 10; o.push(`<line x1="${xm}" y1="${y1}" x2="${xm}" y2="${hb}" stroke="${col}" stroke-width="3"/><polygon points="${xm},${y2} ${xm - 6},${hb} ${xm + 6},${hb}" fill="${col}"/>`); }
    }
  });
  lvl(o, 760, 860, Y(-635), C.tealDark, 6);
  o.push(tc(810, Y(-635) + 24, 'CaO(s)', { size: 14.5, weight: 700 })); o.push(tc(810, Y(-635) + 44, 'ΔH~f~ = −635', { size: 15, weight: 700 }));
  o.push(`<line x1="${cx(6) + 38}" y1="${Y(2823)}" x2="772" y2="${Y(2823)}" stroke="${C.muted}" stroke-width="2" stroke-dasharray="5 5"/>`);
  o.push(arrow(772, Y(2823), 772, Y(-635) - 6, { color: C.blue, w: 3.5 }));
  o.push(t(784, Y(900), 'ΔH~latt~', { size: 18, weight: 700, fill: C.blue })); o.push(t(784, Y(900) + 24, '−3458', { size: 20, weight: 700, fill: C.blue }));
  o.push(t(40, 120, 'Energy / kJ mol⁻¹ (drawn to scale)', { size: 15, fill: C.muted }));
  return finish(o, Y(-635) + 80, 'Born–Haber cycle for CaO', ['Sum of steps = 178 + 590 + 1150 + 248 − 141 + 798 = +2823. ΔH~f~ = +2823 + ΔH~latt~, so ΔH~latt~ = −635 − 2823 = −3458 kJ mol⁻¹ (data supplied).']);
}
export const figures = [{ name: '01-cao-cycle', after: '## Building a Born–Haber cycle', svg: fig(),
  alt: 'Energy-level Born-Haber cycle for CaO. From Ca(s) and half O2(g): atomisation of Ca +178; IE1 +590; IE2 +1150; atomisation of O +248; first electron affinity of O -141; second electron affinity +798, reaching Ca2+(g) and O2-(g) at +2823; lattice energy -3458 reaches CaO(s) at the enthalpy of formation, -635 kJ per mole.',
  caption: 'Born–Haber cycle for CaO: steps +178, +590, +1150, +248, −141, +798 sum to +2823; lattice energy = −635 − 2823 = −3458 kJ mol⁻¹.' }];
