// The universal indicator colours and pH scale, and indicator colours (0620 7.1).
import { C, t, rect, band, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-the-characteristic-properties-of-acids-and-bases';
function fig() {
  const o = [];
  o.push(t(450, 128, 'Universal indicator colours and pH', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const cols = ['#d9453a', '#d9453a', '#d9453a', '#e8923a', '#e8923a', '#f2d84a', '#f2d84a', '#6fae5b', '#4f86d4', '#4f86d4', '#4f86d4', '#7b4fa8', '#7b4fa8', '#7b4fa8', '#7b4fa8'];
  const x0 = 60, cw = 52, y = 150;
  cols.forEach((c, i) => {
    o.push(rect(x0 + i * cw, y, cw, 64, c, C.ink, 2, 0));
    o.push(t(x0 + i * cw + cw / 2, y + 41, String(i), { size: 22, weight: 700, anchor: 'middle', fill: i === 5 || i === 6 ? C.ink : '#ffffff' }));
  });
  const br = [[0, 2, 'red', 'strongly acidic'], [3, 6, 'orange / yellow', 'weakly acidic'], [7, 7, 'green', 'neutral'], [8, 10, 'blue', 'weakly alkaline'], [11, 14, 'purple', 'strongly alkaline']];
  br.forEach(([a, b, c, d]) => {
    const xa = x0 + a * cw + 3, xb = x0 + (b + 1) * cw - 3;
    o.push(`<path d="M${xa},224 L${xa},234 L${xb},234 L${xb},224" fill="none" stroke="${C.ink}" stroke-width="2.5"/>`);
    o.push(t((xa + xb) / 2, 258, c, { size: 16, weight: 700, anchor: 'middle' }));
    o.push(t((xa + xb) / 2, 280, d, { size: 15, anchor: 'middle', fill: C.muted }));
  });
  o.push(t(450, 330, 'Lower pH: higher H⁺ concentration. pH above 7: higher OH⁻ concentration.', { size: 16, anchor: 'middle', fill: C.muted }));
  // indicator table
  band(o, 40, 360, 820, 'Other indicators', C.tealDark, { size: 19, h: 40 });
  const hd = [['Indicator', 60], ['In acid', 340], ['In alkali', 600]];
  hd.forEach(([h, x]) => o.push(t(x, 428, h, { size: 16, weight: 700, fill: C.muted })));
  const rows = [['Litmus', 'red', '#d9453a', 'blue', '#4f86d4'], ['Thymolphthalein', 'colourless', '#ffffff', 'blue', '#4f86d4'], ['Methyl orange', 'red', '#d9453a', 'yellow', '#f2d84a']];
  rows.forEach(([n, a, ac, b, bc], i) => {
    const yy = 440 + i * 54;
    o.push(rect(40, yy, 820, 48, i % 2 ? '#ffffff' : C.tealLight, C.panelEdge, 2, 8));
    o.push(t(60, yy + 32, n, { size: 18, weight: 700 }));
    o.push(rect(340, yy + 12, 24, 24, ac, C.ink, 2, 4)); o.push(t(374, yy + 31, a, { size: 18 }));
    o.push(rect(600, yy + 12, 24, 24, bc, C.ink, 2, 4)); o.push(t(634, yy + 31, b, { size: 18 }));
  });
  o.push(t(450, 636, 'Neutralisation: H⁺(aq) + OH⁻(aq) → H₂O(l)', { size: 18, anchor: 'middle', weight: 700 }));
  o.push(t(450, 662, 'Universal indicator gives a pH value; the others only show acid or alkali.', { size: 16, anchor: 'middle', fill: C.muted }));
  return done(o, 690, 'Indicators and the pH scale');
}
export const figures = [{
  name: '01-ph-scale-and-indicators', after: '## Indicators and the pH scale', svg: fig(),
  alt: 'The pH scale from 0 to 14 coloured as universal indicator: red 0 to 2 strongly acidic; orange or yellow 3 to 6 weakly acidic; green 7 neutral; blue 8 to 10 weakly alkaline; purple 11 to 14 strongly alkaline. Other indicators: litmus red in acid and blue in alkali; thymolphthalein colourless in acid and blue in alkali; methyl orange red in acid and yellow in alkali. Neutralisation: H+ plus OH- gives H2O.',
  caption: 'Universal indicator colours against pH, and the colours of litmus, thymolphthalein and methyl orange.' }];
