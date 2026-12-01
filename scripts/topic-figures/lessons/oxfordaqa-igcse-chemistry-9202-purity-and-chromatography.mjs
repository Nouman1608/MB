// Figure for OxfordAQA IGCSE Chemistry 9202, Purity and chromatography: paper chromatography and Rf.
import { C, t, tc, rect, line, arrow, lines, card, finish } from './_oaqa-igcse-chem-9202-helpers.mjs';
import { dash } from '../shapes.mjs';
export const slug = 'oxfordaqa-igcse-chemistry-9202-purity-and-chromatography';
function fig() {
  const o = []; const y0 = 100, h = 450;
  card(o, 50, y0, 400, h, 'Paper chromatography', '#ffffff', C.tealDark);
  const px = 160, pw = 160, ptop = 160, pbot = 500, ys = 440, yf = 200;
  o.push(rect(px, ptop, pw, pbot - ptop, '#faf8ee', C.rockDark, 2.5, 2));
  o.push(dash(px, yf, px + pw + 8, yf, C.blue, 2.5));
  o.push(t(px + pw + 14, yf + 5, 'Solvent front', { size: 15, weight: 700, fill: C.blue }));
  o.push(dash(px, ys, px + pw + 8, ys, C.ink, 2.5));
  o.push(t(px + pw + 14, ys + 5, 'Start line', { size: 15, weight: 700 }));
  o.push(t(px + pw + 14, ys + 24, '(in pencil)', { size: 14, fill: C.muted }));
  [[px + 40, 400], [px + 85, 330], [px + 125, 262]].forEach(([x, y], i) => o.push(`<ellipse cx="${x}" cy="${y}" rx="14" ry="10" fill="${[C.rust, C.olive, C.blue][i]}" stroke="${C.ink}" stroke-width="2"/>`));
  o.push(`<rect x="${px - 30}" y="474" width="${pw + 60}" height="48" fill="#b9d3ea" fill-opacity="0.7" stroke="${C.blue}" stroke-width="2.5"/>`);
  o.push(t(px - 22, 507, 'Solvent', { size: 15, weight: 700, fill: C.blue }));
  // distance arrows
  o.push(arrow(122, ys, 122, 332, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(t(100, 386, 'a', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(arrow(80, ys, 80, yf + 2, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(t(58, 330, 'b', { size: 20, weight: 700, fill: C.rust }));
  card(o, 470, y0, 380, h, 'Calculating Rf', C.tealLight, C.tealDark);
  let y = lines(o, 488, 176, [['Rf = distance moved by substance ÷ distance moved by solvent', { weight: 700 }]], 345, { size: 17, lh: 1.4 }) + 4;
  y = lines(o, 488, y, [['On the diagram, for the middle spot: a ÷ b', { fill: C.tealDark }]], 345, { size: 16, lh: 1.4 }) + 12;
  y = lines(o, 488, y, ['• Measure both distances from the start line', '• No units; always less than 1', '• Same substance in the same solvent gives the same Rf'], 345, { size: 16, lh: 1.4 }) + 12;
  lines(o, 488, y, [['Stationary phase: the paper (does not move)', { weight: 700 }], ['Mobile phase: the solvent (moves)', { weight: 700 }], 'A substance more soluble in the solvent travels further up the paper.'], 345, { size: 16, lh: 1.4 });
  return finish(o, y0 + h, 'Paper chromatography and Rf', ['One spot suggests a pure substance; two or more spots show a mixture. Compare Rf values measured in the same solvent.']);
}
export const figures = [{
  name: '01-chromatography-rf', after: '## Paper chromatography (statements d and e)', svg: fig(),
  alt: 'A chromatography paper stands with its lower edge in solvent. A pencil start line sits above the solvent surface, with three spots at different heights above it, and a dashed line near the top marks the solvent front. Distance a runs from the start line to the middle spot and distance b runs from the start line to the solvent front. Rf = distance moved by substance ÷ distance moved by solvent, which is a ÷ b for the middle spot. Measure both distances from the start line; Rf has no units and is less than 1; the same substance in the same solvent gives the same Rf. The paper is the stationary phase and the solvent is the mobile phase; a substance more soluble in the solvent travels further.',
  caption: 'Rf = distance moved by the substance ÷ distance moved by the solvent, both from the start line.' }];
