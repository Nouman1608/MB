// Figure for OxfordAQA A-level Chemistry 9620 3.3.6.2: precise masses of four formulae with Mr 60 against the measured molecular ion.
import { C, t, tc, finish, pnl, line, circ, rect } from './_oxa-chem-g4-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-6-2';
function fig() {
  const o = []; pnl(o, 110, 380, 'Formulae with whole-number Mr 60: precise masses', 50, 800);
  const x0 = 100, k = 9000, X = (m) => x0 + (m - 60.0) * k, y = 360;
  const meas = X(60.0573);
  o.push(rect(meas - 6, 175, 12, 200, '#f6e3d6', 'none', 0, 4));
  o.push(tc(meas, 192, 'measured M^+^ = 60.0573', { size: 15, weight: 700, fill: C.rust }));
  o.push(line(x0 - 20, y, 840, y, C.ink, 3));
  for (let i = 0; i <= 8; i++) { const m = 60 + i * 0.01, x = X(m); o.push(line(x, y - 7, x, y + 7, C.ink, 2)); o.push(tc(x, y + 30, m.toFixed(2), { size: 13.5, fill: C.muted })); }
  o.push(tc(450, y + 56, 'precise relative mass (¹²C = 12.0000)', { size: 14, fill: C.muted }));
  const items = [['C₂H₄O₂', 60.0210, 252, true], ['CH₄N₂O', 60.0323, 288, false], ['C₃H₈O', 60.0573, 252, true], ['C₂H₈N₂', 60.0686, 288, false]];
  items.forEach(([f, m, ly, ok]) => {
    const x = X(m), col = ok ? C.tealDark : C.muted;
    o.push(line(x, ly + 8, x, y - 10, col, 2));
    o.push(circ(x, y, 9, ok ? C.mustard : '#d8dde0', C.ink, 2.5));
    o.push(tc(x, ly - 8, f, { size: 19, weight: 700, fill: col })); o.push(tc(x, ly + 8 + 0, '', { size: 1 }));
    o.push(tc(x, ly - 30, m.toFixed(4), { size: 14.5, fill: col }));
  });
  o.push(tc(450, 440, 'C, H and O only: C₂H₄O₂ (60.0210) and C₃H₈O (60.0573) are candidates; the two with N are excluded.', { size: 14.5, fill: C.ink }));
  return finish(o, 480, 'Matching a precise molecular mass', ['The measured value 60.0573 matches C₃H₈O. C₂H₄O₂ (60.0210) differs in the second decimal place. Mass spectrometry gives the formula only, so propan-1-ol, propan-2-ol and methoxyethane still need other tests to separate them.']);
}
export const figures = [{ name: '01-precise-mass-line', after: '## Reading the molecular ion', svg: fig(),
  alt: 'Number line of precise masses from 60.00 to 60.08 showing four formulae with whole-number Mr 60: C2H4O2 at 60.0210, CH4N2O at 60.0323, C3H8O at 60.0573 and C2H8N2 at 60.0686. A shaded band marks the measured molecular ion at 60.0573, which matches C3H8O. The two formulae containing nitrogen are greyed out because the compound contains only C, H and O.',
  caption: 'A measured M⁺ of 60.0573 matches C₃H₈O; other formulae with Mr 60 have different precise masses.' }];
