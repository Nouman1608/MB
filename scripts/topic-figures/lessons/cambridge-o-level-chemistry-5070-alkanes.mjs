// Figure for Cambridge O Level Chemistry 5070, Alkanes: substitution of methane with chlorine in UV light.
import { C, t, tc, rect, line, arrow, atom, finish, lines } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-alkanes';
// Draw a central carbon with four neighbours (left, right, up, down).
function ch4(o, cx, cy, up, down, left, right) {
  const L = 44;
  [[0, -L, up], [0, L, down], [-L, 0, left], [L, 0, right]].forEach(([dx, dy]) => o.push(line(cx, cy, cx + dx, cy + dy, C.ink, 3)));
  [[0, -L, up], [0, L, down], [-L, 0, left], [L, 0, right]].forEach(([dx, dy, s]) => atom(o, cx + dx, cy + dy, s, s === 'Cl' ? 19 : 15, s === 'Cl' ? '#d9ecc8' : '#ffffff'));
  atom(o, cx, cy, 'C', 17, C.cream);
}
function fig() {
  const o = [];
  o.push(rect(50, 100, 800, 330, '#ffffff', C.panelEdge, 2.5, 14));
  const cy = 260;
  ch4(o, 130, cy, 'H', 'H', 'H', 'H');
  o.push(tc(130, 360, 'methane', { size: 16, weight: 700 })); o.push(tc(130, 382, 'CH₄', { size: 16 }));
  o.push(t(212, cy + 6, '+', { size: 26, weight: 700 }));
  o.push(line(268, cy, 316, cy, C.ink, 3)); atom(o, 268, cy, 'Cl', 19, '#d9ecc8'); atom(o, 316, cy, 'Cl', 19, '#d9ecc8');
  o.push(tc(292, 360, 'chlorine', { size: 16, weight: 700 })); o.push(tc(292, 382, 'Cl₂', { size: 16 }));
  o.push(arrow(360, cy, 450, cy, { w: 4 }));
  o.push(tc(405, cy - 20, 'UV light', { size: 16, weight: 700, fill: C.rust }));
  ch4(o, 540, cy, 'H', 'H', 'H', 'Cl');
  o.push(tc(540, 360, 'chloromethane', { size: 16, weight: 700 })); o.push(tc(540, 382, 'CH₃Cl', { size: 16 }));
  o.push(t(638, cy + 6, '+', { size: 26, weight: 700 }));
  o.push(line(724, cy, 772, cy, C.ink, 3)); atom(o, 724, cy, 'H', 15); atom(o, 772, cy, 'Cl', 19, '#d9ecc8');
  o.push(tc(748, 360, 'hydrogen chloride', { size: 16, weight: 700 })); o.push(tc(748, 382, 'HCl', { size: 16 }));
  o.push(tc(450, 140, 'CH₄ + Cl₂ → CH₃Cl + HCl', { size: 21, weight: 700, fill: C.tealDark }));
  o.push(tc(450, 168, 'Substitution: one H is replaced by one Cl (monosubstitution)', { size: 16 }));
  return finish(o, 430, 'Chlorine substitution of methane', ['The other product is always HCl. UV light provides the activation energy, so there is no reaction in the dark. Atoms are shown as lettered circles; each carbon forms four single bonds.']);
}
export const figures = [{
  name: '01-methane-chlorine-substitution', after: '## Substitution by chlorine', notesAfter: '## Substitution with chlorine',
  check: ['CH3Cl', 'HCl', 'UV', 'activation energy'], svg: fig(),
  alt: 'Displayed-formula equation for the substitution of methane with chlorine in ultraviolet light. Methane, a carbon bonded to four hydrogen atoms, reacts with chlorine, Cl–Cl, to give chloromethane, a carbon bonded to three hydrogen atoms and one chlorine atom, plus hydrogen chloride, H–Cl. CH₄ + Cl₂ → CH₃Cl + HCl. One hydrogen is replaced by one chlorine; the other product is always HCl; UV light provides the activation energy.',
  caption: 'CH₄ + Cl₂ → CH₃Cl + HCl: UV light provides the activation energy; one H is replaced by one Cl.' }];
