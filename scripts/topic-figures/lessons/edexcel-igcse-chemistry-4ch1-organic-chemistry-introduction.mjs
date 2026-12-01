// Figure for Edexcel IGCSE Chemistry 4CH1, Organic chemistry introduction: the five types of formula.
// The study guide uses butane as its example and the revision notes use propene, so the figure shows both.
import { C, t, rect, circ, tableRows, finish } from './_edexcel-igcse-chem-helpers.mjs';
export const slug = 'edexcel-igcse-chemistry-4ch1-organic-chemistry-introduction';
const ln = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`;
const at = (x, y, s) => circ(x, y, 15, '#ffffff', 'none', 0) + t(x, y + 7, s, { size: 19, weight: 700, anchor: 'middle', fill: s === 'C' ? C.ink : C.blue });
// chain of carbons at xs (all at y); dbl = index of bond (between carbon i and i+1) that is double; hs = [up, down] H flags per carbon; capL/capR = end H on the chain ends
function chain(xs, y, dbl, hs, capL, capR) {
  let s = '';
  xs.slice(0, -1).forEach((x, i) => { if (i === dbl) { s += ln(x, y - 6, xs[i + 1], y - 6) + ln(x, y + 6, xs[i + 1], y + 6); } else s += ln(x, y, xs[i + 1], y); });
  xs.forEach((x, i) => { if (hs[i][0]) s += ln(x, y, x, y - 50); if (hs[i][1]) s += ln(x, y, x, y + 50); });
  if (capL) s += ln(xs[0], y, xs[0] - 50, y);
  if (capR) s += ln(xs[xs.length - 1], y, xs[xs.length - 1] + 50, y);
  xs.forEach((x) => { s += at(x, y, 'C'); });
  xs.forEach((x, i) => { if (hs[i][0]) s += at(x, y - 50, 'H'); if (hs[i][1]) s += at(x, y + 50, 'H'); });
  if (capL) s += at(xs[0] - 50, y, 'H');
  if (capR) s += at(xs[xs.length - 1] + 50, y, 'H');
  return s;
}
function fig() {
  const o = [];
  const y = tableRows(o, ['Type', 'Propene (alkene)', 'Butane (alkane)'], [150, 320, 330], [
    ['Empirical', 'CH₂', 'C₂H₅'], ['Molecular', 'C₃H₆', 'C₄H₁₀'], ['General', 'CₙH₂ₙ', 'CₙH₂ₙ₊₂'], ['Structural', 'CH₂=CHCH₃', 'CH₃CH₂CH₂CH₃'],
  ], { x0: 50, y0: 100 });
  const ry = y, rh = 160;
  o.push(rect(50, ry, 800, rh, C.tealLight, C.panelEdge, 2, 8));
  o.push(t(64, ry + 90, 'Displayed', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(chain([320, 385, 450], ry + 80, 0, [[1, 1], [1, 0], [1, 1]], false, true).replace(/(<line[^>]*\/>)(?=<line[^>]*stroke-width="3"[^>]*\/>)/, '$1'));
  o.push(chain([600, 660, 720, 780], ry + 80, -1, [[1, 1], [1, 1], [1, 1], [1, 1]], true, true));
  return finish(o, ry + rh, 'Five types of formula', ['Drawing rules: carbon 4 bonds, hydrogen 1, oxygen 2, halogen 1.', 'Check every atom after drawing.']);
}
export const figures = [{
  name: '01-formula-types', after: '## The five types of formula (4.2)', svg: fig(),
  alt: 'A table of the five types of formula for propene, an alkene, and butane, an alkane. Empirical: CH2 and C2H5. Molecular: C3H6 and C4H10. General: CnH2n and CnH2n+2. Structural: CH2=CHCH3 and CH3CH2CH2CH3. Displayed formulae show every atom and bond: propene has a C=C double bond between the first two carbons with two hydrogens on the first, one on the second and three on the third; butane has four carbons in a row each with two hydrogens above and below, and a hydrogen at each end. Every carbon has 4 bonds. Drawing rules: carbon 4 bonds, hydrogen 1, oxygen 2, halogen 1.',
  caption: 'The five types of formula, for propene (alkene) and butane (alkane).' }];
