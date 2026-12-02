// Figure for Cambridge O Level Chemistry 5070, Chromatography: reading a chromatogram and Rf values.
import { C, t, tc, rect, line, dash, lines, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-chromatography';
function fig() {
  const o = [];
  o.push(rect(50, 100, 470, 480, '#ffffff', C.panelEdge, 2.5, 14));
  const base = 500, px = 60, front = base - 5 * 60; // 60 px per cm
  o.push(rect(150, 160, 340, 370, '#faf8ee', C.rockDark, 2.5, 2));
  o.push(dash(150, front, 490, front, C.blue, 2.5));
  o.push(line(150, base, 490, base, C.ink, 2.5));
  // ruler on the left: distance from the baseline in cm
  o.push(line(120, base, 120, front, C.muted, 2));
  for (let k = 0; k <= 5; k++) { o.push(line(112, base - k * px, 120, base - k * px, C.muted, 2)); o.push(t(104, base - k * px + 5, String(k), { size: 14, anchor: 'end', fill: C.muted })); }
  o.push(`<text x="68" y="${(base + front) / 2}" font-size="13" fill="${C.muted}" text-anchor="middle" transform="rotate(-90 68 ${(base + front) / 2})">distance from baseline / cm</text>`);
  const spots = [['U', 180, [1.5, 4.0]], ['V', 258, [1.5]], ['W', 336, [2.5]], ['X', 414, [4.0]]];
  spots.forEach(([n, x, ds]) => {
    ds.forEach((d) => {
      o.push(`<ellipse cx="${x}" cy="${base - d * px}" rx="14" ry="9" fill="${C.rust}" stroke="${C.ink}" stroke-width="2"/>`);
      o.push(t(x + 20, base - d * px + 5, (d / 5).toFixed(2), { size: 14, weight: 700, fill: C.tealDark }));
    });
    o.push(tc(x, base + 26, n, { size: 18, weight: 700 }));
  });
  o.push(t(300, front - 6, 'Solvent front: 5.0 cm', { size: 14, weight: 700, fill: C.blue }));
  o.push(t(160, base + 62, 'Baseline (pencil); sample letters below it', { size: 14, fill: C.muted }));
  o.push(rect(540, 100, 310, 480, C.tealLight, C.tealDark, 3, 14));
  o.push(t(558, 134, 'Reading the chromatogram', { size: 19, weight: 700, fill: C.tealDark }));
  let y = lines(o, 558, 172, [['Rf = distance travelled by substance ÷ distance travelled by solvent', { weight: 700 }]], 275, { size: 16 }) + 6;
  y = lines(o, 558, y, ['Both distances measured from the baseline. Rf has no units and is between 0 and 1.'], 275, { size: 15 }) + 12;
  y = lines(o, 558, y, [['Spot at 1.5 cm: 1.5 ÷ 5.0 = 0.30', { fill: C.ink }], ['Spot at 2.5 cm: 2.5 ÷ 5.0 = 0.50', {}], ['Spot at 4.0 cm: 4.0 ÷ 5.0 = 0.80', {}]], 275, { size: 15 }) + 12;
  y = lines(o, 558, y, [['U is impure (two spots) and contains V and X but not W.', { weight: 700, fill: C.tealDark }]], 275, { size: 16 }) + 12;
  lines(o, 558, y, ['One spot: pure (in that solvent). Two or more spots: a mixture. A spot level with a known substance on the same paper: the sample contains that substance.'], 275, { size: 15 });
  return finish(o, 580, 'Chromatography: matching spots and Rf values', ['A sample and references are run on the same paper in the same solvent. One spot means pure only if every component moved; check the baseline for an undissolved spot.']);
}
export const figures = [{
  name: '01-chromatogram-rf', after: '## Worked example 1: identifying the parts of a mixture', notesAfter: '## Quick interpretation drill',
  check: ['U', '0.30', '0.80', '5.0 cm'], svg: fig(),
  alt: 'A chromatogram of samples U, V, W and X with a pencil baseline and a solvent front 5.0 cm above it. U has two spots, at 1.5 cm and 4.0 cm, with Rf 0.30 and 0.80. V has one spot at 1.5 cm, Rf 0.30. W has one spot at 2.5 cm, Rf 0.50. X has one spot at 4.0 cm, Rf 0.80. Rf is the distance travelled by the substance divided by the distance travelled by the solvent. U is impure and contains V and X but not W.',
  caption: 'Spots level with a reference show what a sample contains; Rf = distance of spot ÷ distance of solvent front.' }];
