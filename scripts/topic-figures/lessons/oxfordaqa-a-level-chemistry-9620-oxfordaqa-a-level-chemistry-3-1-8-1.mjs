// Figure for OxfordAQA A-level Chemistry 9620 3.1.8.1 Born-Haber cycles: symbolic CaCl2 cycle (the notes give equations, no numbers).
import { C, t, tc, arrow, level, finish, rect, dash } from './_oxa-chem-g2-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-8-1';
function fig() {
  const o = [];
  const lv = [
    { y: 450, x: 85, sp: ['Ca(s) + Cl₂(g)'] },
    { y: 395, x: 215, step: ['ΔatH(Ca)'], sp: ['Ca(g) + Cl₂(g)'] },
    { y: 255, x: 345, step: ['IE₁ + IE₂'], sp: ['Ca^2+^(g) + Cl₂(g)', '+ 2e^−^'] },
    { y: 190, x: 475, step: ['2ΔatH(Cl)'], sp: ['Ca^2+^(g) + 2Cl(g)', '+ 2e^−^'] },
    { y: 285, x: 605, step: ['2EA₁(Cl)'], sp: ['Ca^2+^(g)', '+ 2Cl^−^(g)'] },
    { y: 520, x: 735, step: ['lattice formation'], sp: ['CaCl₂(s)'] },
  ];
  o.push(dash(40, lv[0].y, 825, lv[0].y, C.panelEdge, 2));
  o.push(tc(85, lv[0].y + 50, 'zero level', { size: 14, fill: C.muted }));
  lv.forEach((l) => o.push(level(l.x - 48, l.x + 48, l.y, C.tealDark, 6)));
  lv.forEach((l, i) => {
    if (i === 0) { o.push(tc(l.x, l.y + 28, l.sp[0], { size: 14, weight: 700 })); return; }
    if (i === 5) { o.push(tc(l.x, l.y + 28, l.sp[0], { size: 14, weight: 700 })); o.push(t(676, 360, l.step[0], { size: 16, weight: 700, fill: C.blue })); return; }
    let yy = l.y - 14;
    for (let j = l.sp.length - 1; j >= 0; j--) { o.push(tc(l.x, yy, l.sp[j], { size: 14, weight: 700 })); yy -= 18; }
    o.push(tc(l.x, yy, l.step[0], { size: 17, weight: 700, fill: l.y < lv[i - 1].y ? C.rust : C.blue }));
  });
  for (let i = 0; i < 5; i++) {
    const a = lv[i], b = lv[i + 1], xm = (a.x + b.x) / 2, up = b.y < a.y;
    o.push(arrow(xm, a.y, xm, b.y + (up ? 6 : -6), { color: up ? C.rust : C.blue, marker: up ? 'ahR' : 'ah', w: 3 }));
  }
  o.push(dash(783, lv[5].y, 840, lv[5].y, C.panelEdge, 2));
  o.push(arrow(828, lv[0].y, 828, lv[5].y - 6, { color: C.ink, w: 3 }));
  o.push(t(814, 485, 'ΔfH', { size: 17, weight: 700, anchor: 'end' }));
  o.push(rect(60, 120, 150, 54, '#ffffff', C.panelEdge, 2, 8)); o.push(`<line x1="72" y1="136" x2="100" y2="136" stroke="${C.rust}" stroke-width="3.5"/>`); o.push(t(108, 141, 'endothermic', { size: 14 }));
  o.push(`<line x1="72" y1="158" x2="100" y2="158" stroke="${C.blue}" stroke-width="3.5"/>`); o.push(t(108, 163, 'exothermic', { size: 14 }));
  o.push(t(60, 600, 'Levels not to scale: the shape shows which steps go up and which go down.', { size: 15, fill: C.muted }));
  return finish(o, 640, 'Born–Haber cycle for CaCl₂', ['ΔfH = ΔatH(Ca) + IE₁ + IE₂ + 2ΔatH(Cl) + 2EA₁(Cl) + lattice formation, so lattice formation = ΔfH − (steps to gaseous ions). ΔatH(Cl) is half the Cl–Cl bond enthalpy.']);
}
export const figures = [{ name: '01-cacl2-cycle', after: '## The logic of the cycle', svg: fig(),
  alt: 'Born-Haber cycle for calcium chloride, not to scale. From Ca(s) and Cl2(g) the steps are atomisation of Ca, first and second ionisation energies, two chlorine atomisations, two first electron affinities, and lattice formation to CaCl2(s). The first four steps go up and the last two go down. A direct arrow from the elements to CaCl2(s) is the enthalpy of formation.',
  caption: 'Born–Haber cycle for CaCl₂ (not to scale): endothermic steps go up, exothermic steps go down; ΔfH is the direct route.' }];
