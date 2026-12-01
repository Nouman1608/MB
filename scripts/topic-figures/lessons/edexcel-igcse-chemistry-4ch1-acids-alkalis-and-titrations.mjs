// Figure for Edexcel IGCSE Chemistry 4CH1, Acids, alkalis and titrations: pH scale bands and indicator colours.
import { C, t, rect, line, finish, circ } from './_edexcel-igcse-chem-helpers.mjs';
export const slug = 'edexcel-igcse-chemistry-4ch1-acids-alkalis-and-titrations';
const cols = ['#d9372b', '#e0452b', '#e65a2a', '#ee7b2d', '#f3a02e', '#f2c230', '#e6dc3a', '#6fb552', '#4aa58a', '#3f86b8', '#3f6bb8', '#5a55b0', '#6e47a8', '#7b3f9f', '#7a2f95'];
function fig() {
  const o = []; const x0 = 60, cw = 52, y0 = 120;
  cols.forEach((c, i) => { o.push(rect(x0 + i * cw, y0, cw, 56, c, C.ink, 2)); o.push(t(x0 + i * cw + cw / 2, y0 + 80, String(i), { size: 18, weight: 700, anchor: 'middle' })); });
  const bands = [[0, 4, 'strongly acidic'], [4, 7, 'weakly acidic'], [7, 8, 'neutral'], [8, 11, 'weakly alkaline'], [11, 15, 'strongly alkaline']];
  bands.forEach(([a, b, lab]) => {
    const xa = x0 + a * cw + 3, xb = x0 + b * cw - 3, cx = (xa + xb) / 2;
    o.push(line(xa, y0 + 104, xb, y0 + 104, C.tealDark, 3));
    o.push(t(cx, y0 + 132, lab, { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark }));
  });
  o.push(t(450, y0 + 172, 'Universal indicator colour run: red (low pH) → orange → yellow → green (7) → blue → purple (high pH)', { size: 16, anchor: 'middle', fill: C.muted }));
  const ty = y0 + 210;
  o.push(rect(50, ty, 800, 40, C.tealDark, C.tealDark, 2, 8));
  ['Indicator', 'In acid', 'In alkali'].forEach((h, i) => o.push(t(50 + [0, 260, 530][i] + 16, ty + 27, h, { size: 17, weight: 700, fill: '#ffffff' })));
  const rows = [['Litmus', ['Red', '#d9372b'], ['Blue', '#3f6bb8']], ['Phenolphthalein', ['Colourless', '#ffffff'], ['Pink', '#e86aa6']], ['Methyl orange', ['Red', '#d9372b'], ['Yellow', '#f2d23a']]];
  rows.forEach((r, k) => {
    const y = ty + 46 + k * 50;
    o.push(rect(50, y, 800, 44, k % 2 ? '#ffffff' : C.tealLight, C.panelEdge, 2, 8));
    o.push(t(66, y + 29, r[0], { size: 17, weight: 700, fill: C.tealDark }));
    [r[1], r[2]].forEach(([n, c], j) => { const x = 50 + [260, 530][j] + 16; o.push(circ(x + 12, y + 22, 12, c, C.ink, 2)); o.push(t(x + 34, y + 29, n, { size: 17 })); });
  });
  return finish(o, ty + 46 + 3 * 50 - 6, 'pH scale and indicator colours', ['Phenolphthalein is the only one with no colour; methyl orange is never orange in alkali.']);
}
export const figures = [{
  name: '01-ph-scale-and-indicators', after: '## The pH scale and universal indicator (2.29, 2.30)', svg: fig(),
  alt: 'A coloured pH scale from 0 to 14 running from red through orange, yellow and green at 7 to blue and purple. Brackets mark pH 0 to 3 as strongly acidic, 4 to 6 weakly acidic, 7 neutral, 8 to 10 weakly alkaline and 11 to 14 strongly alkaline. A table lists indicator colours: litmus is red in acid and blue in alkali, phenolphthalein is colourless in acid and pink in alkali, and methyl orange is red in acid and yellow in alkali.',
  caption: 'The pH bands and the colours of the three single indicators.' }];
