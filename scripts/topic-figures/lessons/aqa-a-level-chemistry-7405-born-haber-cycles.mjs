// Figure for AQA A-level Chemistry 7405, Born-Haber cycles: MgCl2 energy-level cycle (values from the notes).
import { C, t, tc, arrow, level, finish, rect } from './_aqa-chem-c03-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-born-haber-cycles';
function fig() {
  const o = []; const y0 = 536, k = 0.13;
  const Y = (E) => Math.round(y0 - E * k);
  const lv = [
    { E: 0, x: 100, step: null, sp: ['Mg(s) + Cl₂(g)'] },
    { E: 148, x: 240, step: ['+148', 'ΔatH(Mg)'], sp: ['Mg(g) + Cl₂(g)'] },
    { E: 2337, x: 380, step: ['+2189', 'IE₁ + IE₂'], sp: ['Mg^2+^(g) + Cl₂(g)', '+ 2e^−^'] },
    { E: 2581, x: 520, step: ['+244', '2 × ½ Cl–Cl'], sp: ['Mg^2+^(g) + 2Cl(g)', '+ 2e^−^'] },
    { E: 1883, x: 660, step: ['−698', '2 × EA₁'], sp: ['Mg^2+^(g)', '+ 2Cl^−^(g)'] },
    { E: -641, x: 800, step: ['−2524', 'lattice formation'], sp: ['MgCl₂(s)'] },
  ];
  o.push('<line x1="40" y1="' + Y(0) + '" x2="860" y2="' + Y(0) + '" stroke="' + C.panelEdge + '" stroke-width="2" stroke-dasharray="6 6"/>');
  lv.forEach((l) => o.push(level(l.x - 50, l.x + 50, Y(l.E), C.tealDark, 6)));
  lv.forEach((l, i) => {
    const y = Y(l.E);
    if (i === 0) { o.push(tc(l.x, y + 28, l.sp[0], { size: 14, weight: 700 })); return; }
    const up = i < 5; // labels above the bar, except the last which has species below
    let yy = y - 14;
    const spl = i === 5 ? [] : l.sp;
    for (let j = spl.length - 1; j >= 0; j--) { o.push(tc(l.x, yy, spl[j], { size: 14, weight: 700 })); yy -= 18; }
    o.push(tc(l.x, yy, l.step[1], { size: 13.5, fill: C.muted })); yy -= 18;
    o.push(tc(l.x, yy, l.step[0], { size: 19, weight: 700, fill: l.E > lv[i - 1].E ? C.rust : C.blue }));
    if (i === 5) o.push(tc(l.x, y + 28, l.sp[0], { size: 14, weight: 700 }));
  });
  for (let i = 0; i < 5; i++) {
    const a = lv[i], b = lv[i + 1], xm = (a.x + b.x) / 2, up = b.E > a.E;
    o.push(arrow(xm, Y(a.E), xm, Y(b.E) + (up ? 6 : -6), { color: up ? C.rust : C.blue, marker: up ? 'ahR' : 'ah', w: 3 }));
  }
  o.push(t(60, 140, 'Energy / kJ mol^−1^ (not to scale)', { size: 15, fill: C.muted }));
  return finish(o, 680, 'Born–Haber cycle for MgCl₂', ['ΔfH(MgCl₂) = −641 kJ mol^−1^. Sum of the steps before the lattice = 148 + 2189 + 244 − 698 = 1883, so lattice formation = −641 − 1883 = −2524 kJ mol^−1^.']);
}
export const figures = [{ name: '01-mgcl2-cycle', after: '### Worked example 2: magnesium chloride', svg: fig(),
  alt: 'Energy-level Born-Haber cycle for magnesium chloride. From Mg(s) and Cl2(g) the steps are atomisation of Mg +148, first and second ionisation energies +2189, atomisation of two Cl atoms +244, two first electron affinities -698 to reach Mg2+ and 2Cl-, then lattice formation -2524 to MgCl2(s). The enthalpy of formation is -641 kJ per mole.',
  caption: 'Born–Haber cycle for MgCl₂ (kJ mol⁻¹): +148, +2189, +244, −698, then lattice formation −2524, giving ΔfH = −641.' }];
