// Figure for AQA A-level Chemistry 7405, Mass spectrometry: precise masses of candidates at nominal mass 58 (values from the notes).
import { C, t, tc, rect, line, dot, finish, circ } from './_aqa-chem-c03-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-mass-spectrometry';
function fig() {
  const o = [];
  const X = (v) => 110 + ((v - 58.0) / 0.08) * 680, y0 = 330;
  o.push(rect(50, 110, 800, 330, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 144, 'Candidates with nominal mass 58: precise masses', { size: 19, weight: 700, fill: C.tealDark }));
  o.push(line(100, y0, 800, y0, C.ink, 3));
  [58.00, 58.02, 58.04, 58.06, 58.08].forEach((v) => { o.push(line(X(v), y0 - 6, X(v), y0 + 6, C.ink, 2)); o.push(tc(X(v), y0 + 30, v.toFixed(2), { size: 15 })); });
  o.push(tc(450, y0 + 56, 'precise mass (m/z)', { size: 15, weight: 700 }));
  const cand = [['C₂H₂O₂', 58.0054], ['C₃H₆O', 58.0417], ['C₂H₆N₂', 58.0530], ['C₄H₁₀', 58.0780]];
  cand.forEach(([f, v]) => { o.push(circ(X(v), y0, 9, C.mustard, C.ink, 2.5)); o.push(tc(X(v), y0 - 28, f, { size: 17, weight: 700 })); o.push(tc(X(v), y0 - 48, v.toFixed(4), { size: 14, fill: C.muted })); });
  // measured line
  o.push(`<line x1="${X(58.042)}" y1="${y0 - 125}" x2="${X(58.042)}" y2="${y0 - 70}" stroke="${C.rust}" stroke-width="3" stroke-dasharray="6 5"/>`);
  o.push(tc(X(58.042), y0 - 135, 'measured 58.0420', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(70, 408, 'C₃H₆O: 3(12.0000) + 6(1.0078) + 15.9949 = 58.0417, the closest match to 58.0420', { size: 16.5, weight: 700 }));
  return finish(o, 440, 'Using precise mass to find the molecular formula', ['A low-resolution spectrum gives whole numbers only. A high-resolution spectrum gives m/z to four or more decimal places, which separates formulae with the same nominal mass.']);
}
export const figures = [{ name: '01-precise-mass-candidates', after: '## Worked example 1: three candidates at 58', svg: fig(),
  alt: 'A number line of precise mass from 58.00 to 58.08 with candidate formulae: C2H2O2 58.0054, C3H6O 58.0417, C2H6N2 58.0530 and C4H10 58.0780. The measured molecular ion at 58.0420 lies on C3H6O, calculated as 3(12.0000) + 6(1.0078) + 15.9949 = 58.0417.',
  caption: 'Precise masses of four candidates at nominal mass 58; the measured 58.0420 matches C₃H₆O (58.0417).' }];
