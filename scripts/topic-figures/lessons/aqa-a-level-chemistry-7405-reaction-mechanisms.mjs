// Figures for AQA A-level Chemistry 7405, Reaction mechanisms: curly arrows for nucleophilic substitution and electrophilic addition.
import { C, t, tc, rect, arrow, curly, lonePair, bond, lab, finish, node } from './_aqa-chem-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-reaction-mechanisms';

function subst() {
  const o = [];
  o.push(rect(50, 110, 800, 300, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 146, 'Nucleophilic substitution: halogenoalkane + OH^−^', { size: 20, weight: 700, fill: C.tealDark }));
  // reactants row
  const y = 290;
  lab(o, 120, y, 'O'); lab(o, 80, y, 'H');
  o.push(bond(94, y, 108, y, { w: 3.5 }));
  o.push(lonePair(120, y - 30, 'up'));
  o.push(t(138, y - 12, '−', { size: 24, weight: 700, fill: C.rust }));
  lab(o, 330, y, 'C'); lab(o, 500, y, 'Br');
  o.push(bond(330, y, 500, y, { gap1: 16, gap2: 20 }));
  lab(o, 330, y + 62, 'R'); o.push(bond(330, y + 18, 330, y + 62 - 16));
  o.push(t(352, y + 36, 'δ+', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(t(500, y + 46, 'δ−', { size: 20, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  // arrow 1: lone pair on O to the carbon
  o.push(curly(120, y - 38, 215, y - 118, 318, y - 22, { n: '1' }));
  // arrow 2: C-Br bond to Br
  o.push(curly(420, y - 8, 480, y - 70, 500, y - 24, { n: '2' }));
  // reaction arrow
  o.push(arrow(580, y, 640, y, { w: 4 }));
  // products
  lab(o, 690, y, 'R'); o.push(bond(690, y, 740, y, { gap1: 14 }));
  o.push(t(745, y + 8, 'OH', { size: 22, weight: 700 }));
  o.push(t(690, y + 60, '+', { size: 24, weight: 700, anchor: 'middle' }));
  o.push(t(745, y + 68, 'Br^−^', { size: 22, weight: 700 }));
  o.push(t(70, 392, 'The carbon is δ+; “R” stands for the rest of the molecule. Products: an alcohol and Br^−^.', { size: 16, fill: C.muted }));
  return finish(o, 410, 'Curly arrows: nucleophilic substitution', ['Arrow 1 starts on the lone pair of the oxygen and ends at the carbon. Arrow 2 starts in the middle of the C–Br bond and ends at the bromine.']);
}

function addn() {
  const o = [];
  o.push(rect(50, 110, 800, 300, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 146, 'Electrophilic addition: ethene + HBr', { size: 20, weight: 700, fill: C.tealDark }));
  const y = 290;
  // CH2=CH2
  o.push(t(130, y + 8, 'CH₂', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(t(250, y + 8, 'CH₂', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(`<line x1="162" y1="${y - 4}" x2="218" y2="${y - 4}" stroke="${C.ink}" stroke-width="3.5"/><line x1="162" y1="${y + 6}" x2="218" y2="${y + 6}" stroke="${C.ink}" stroke-width="3.5"/>`);
  lab(o, 360, y, 'H'); lab(o, 440, y, 'Br');
  o.push(bond(360, y, 440, y, { gap1: 14, gap2: 20 }));
  o.push(t(360, y + 46, 'δ+', { size: 18, weight: 700, fill: C.tealDark, anchor: 'middle' })); o.push(t(440, y + 46, 'δ−', { size: 18, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(curly(190, y - 8, 250, y - 110, 352, y - 20, { n: '1' }));
  o.push(curly(404, y - 6, 440, y - 62, 440, y - 24, { n: '2' }));
  o.push(arrow(520, y, 580, y, { w: 4 }));
  o.push(t(610, y + 8, 'CH₃CH₂^+^  +  Br^−^', { size: 24, weight: 700 }));
  o.push(t(70, 392, 'Arrow 1: from the C=C to the δ+ hydrogen. Arrow 2: from the H–Br bond to the bromine.', { size: 16, fill: C.muted }));
  return finish(o, 410, 'Curly arrows: electrophilic addition', ['The intermediate is the carbocation CH₃CH₂⁺. A lone pair on Br^−^ then forms a bond to the positive carbon, giving bromoethane (arrow 3).']);
}
export const figures = [
  { name: '01-nucleophilic-substitution', after: '### Worked example 2: a nucleophile attacking a polar bond (describe in words)', svg: subst(),
    alt: 'Curly arrows for nucleophilic substitution. Hydroxide with a lone pair on oxygen attacks the delta-plus carbon of a halogenoalkane R-C-Br. Arrow 1 goes from the lone pair on oxygen to carbon; arrow 2 goes from the C-Br bond to bromine. The products are an alcohol R-OH and a bromide ion Br-.',
    caption: 'Nucleophilic substitution: arrow 1 from the lone pair on O to the δ+ carbon; arrow 2 from the C–Br bond to Br.' },
  { name: '02-electrophilic-addition', after: '### Worked example 3: an electrophile attacking a C=C bond (describe in words)', svg: addn(),
    alt: 'Curly arrows for electrophilic addition of HBr to ethene. Arrow 1 goes from the C=C bond to the delta-plus hydrogen of H-Br; arrow 2 goes from the H-Br bond to bromine. The products of this step are the carbocation CH3CH2+ and Br-. A lone pair on Br- then bonds to the positive carbon to give bromoethane.',
    caption: 'Electrophilic addition: arrow 1 from C=C to the δ+ hydrogen; arrow 2 from H–Br to Br; the carbocation CH₃CH₂⁺ forms.' },
];
