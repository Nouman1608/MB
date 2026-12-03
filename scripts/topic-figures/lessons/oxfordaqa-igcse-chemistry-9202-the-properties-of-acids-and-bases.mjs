// Figure for OxfordAQA IGCSE Chemistry 9202, The properties of acids and bases: pH and ions.
import { C, t, tc, rect, line, arrow, lines, finish } from './_oaqa-igcse-chem-9202-helpers.mjs';
export const slug = 'oxfordaqa-igcse-chemistry-9202-the-properties-of-acids-and-bases';
function fig() {
  const o = []; const x0 = 70, sw = 54, by = 160, bh = 56;
  for (let p = 0; p <= 14; p++) {
    const fill = p < 7 ? '#f3d9c8' : p === 7 ? '#dce9e7' : '#dfe9f6';
    o.push(rect(x0 + p * sw, by, sw, bh, fill, C.ink, 2, 0));
    o.push(tc(x0 + p * sw + sw / 2, by + bh + 28, String(p), { size: 19, weight: p === 7 ? 700 : 400 }));
  }
  o.push(tc(x0 + 3.5 * sw, by - 16, 'Acidic', { size: 20, weight: 700, fill: C.rust }));
  o.push(tc(x0 + 7.5 * sw, by - 16, 'Neutral', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(tc(x0 + 11 * sw, by - 16, 'Alkaline', { size: 20, weight: 700, fill: C.blue }));
  o.push(tc(450, by + bh + 62, 'pH', { size: 17, weight: 700, fill: C.muted }));
  const cx = x0 + 7.5 * sw;
  o.push(arrow(cx - 40, 300, x0 + 20, 300, { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(tc((cx + x0) / 2 - 10, 336, 'more H⁺(aq): lower pH', { size: 18, weight: 700, fill: C.rust }));
  o.push(arrow(cx + 40, 300, x0 + 15 * sw - 20, 300, { color: C.blue, marker: 'ah', w: 4 }));
  o.push(tc((cx + x0 + 15 * sw) / 2 + 10, 336, 'more OH⁻(aq): higher pH', { size: 18, weight: 700, fill: C.blue }));
  o.push(rect(50, 370, 390, 86, '#f3d9c8', C.rust, 3, 12));
  lines(o, 68, 402, [['Acidic solutions', { weight: 700 }], 'More H⁺(aq) than OH⁻(aq)'], 350, { size: 17, lh: 1.4 });
  o.push(rect(460, 370, 390, 86, '#dfe9f6', C.blue, 3, 12));
  lines(o, 478, 402, [['Alkaline solutions', { weight: 700 }], 'More OH⁻(aq) than H⁺(aq)'], 350, { size: 17, lh: 1.4 });
  o.push(rect(50, 476, 800, 126, '#ffffff', C.panelEdge, 2.5, 12));
  o.push(t(70, 512, 'Neutralisation: H⁺(aq) + OH⁻(aq) → H₂O(l)', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(t(70, 548, 'Diluting an acid: pH rises towards 7 but stays below 7.', { size: 17 }));
  o.push(t(70, 578, 'Diluting an alkali: pH falls towards 7 but stays above 7.', { size: 17 }));
  return finish(o, 602, 'pH and the ions in a solution', ['Neutral solutions, pH 7, have no excess of either ion.']);
}
export const figures = [{
  name: '01-ph-scale-and-ions', after: '## pH and ions (3.5.1 f)', svg: fig(),
  alt: 'A pH scale from 0 to 14. Values below 7 are acidic, 7 is neutral and values above 7 are alkaline. More H⁺(aq) means a lower pH and more OH⁻(aq) means a higher pH. Acidic solutions contain more H⁺(aq) than OH⁻(aq); alkaline solutions contain more OH⁻(aq) than H⁺(aq). Neutralisation: H⁺(aq) + OH⁻(aq) → H₂O(l). Diluting an acid raises its pH towards 7 but it stays below 7; diluting an alkali lowers its pH towards 7 but it stays above 7.',
  caption: 'More H⁺(aq) means a lower pH; more OH⁻(aq) means a higher pH.' }];
