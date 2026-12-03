// Cracking example and the bromine water test (0620 11.5).
import { C, t, rect, panel, tube, band, arrow, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-alkenes';
function fig() {
  const o = [];
  // cracking panel
  o.push(panel(40, 100, 440, 400));
  o.push(t(260, 136, 'Cracking', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(rect(60, 200, 110, 64, C.tealLight, C.tealDark, 3, 12));
  o.push(t(115, 242, 'C₁₀H₂₂', { size: 24, weight: 700, anchor: 'middle' }));
  o.push(t(115, 292, 'larger alkane', { size: 16, anchor: 'middle', fill: C.muted }));
  o.push(arrow(180, 232, 250, 232));
  o.push(t(215, 180, 'high temperature', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(t(215, 200, '+ catalyst', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(rect(260, 200, 200, 64, C.cream, C.olive, 3, 12));
  o.push(t(360, 242, 'C₈H₁₈ + C₂H₄', { size: 24, weight: 700, anchor: 'middle' }));
  o.push(t(360, 292, 'shorter alkane + alkene', { size: 16, anchor: 'middle', fill: C.muted }));
  o.push(t(260, 340, 'Atoms balance:', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(260, 370, 'C: 10 = 8 + 2', { size: 19, anchor: 'middle' }));
  o.push(t(260, 400, 'H: 22 = 18 + 4', { size: 19, anchor: 'middle' }));
  wtext(o, 260, 442, 'Cracking is chemical: bonds break. It makes shorter alkanes, alkenes and hydrogen.', 380, { size: 16, anchor: 'middle', fill: C.muted });
  // bromine panel
  o.push(panel(500, 100, 360, 400));
  o.push(t(680, 136, 'Aqueous bromine test', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(680, 166, 'after shaking with aqueous bromine', { size: 16, anchor: 'middle', fill: C.muted }));
  const OB = '#e8923a';
  o.push(t(590, 224, 'Alkene', { size: 19, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(tube(555, 240, 70, 150, '#f3f7f7', 40));
  o.push(t(590, 428, 'orange →', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(590, 450, 'colourless', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(770, 224, 'Alkane', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(tube(735, 240, 70, 150, OB, 40));
  o.push(t(770, 428, 'stays', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(770, 450, 'orange', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(680, 484, 'unsaturated (C=C) decolourises it', { size: 16, anchor: 'middle', fill: C.muted }));
  return done(o, 530, 'Cracking and the bromine water test');
}
export const figures = [{
  name: '01-cracking-and-bromine-test', after: '## The bromine test for unsaturation', svg: fig(),
  alt: 'Left: cracking turns a larger alkane, C10H22, into a shorter alkane and an alkene, C8H18 plus C2H4, using high temperature and a catalyst; atoms balance with C 10 equals 8 plus 2 and H 22 equals 18 plus 4. Right: the aqueous bromine test. An alkene turns orange bromine colourless; an alkane leaves it orange.',
  caption: 'Cracking C10H22 gives C8H18 and the alkene C2H4; only the alkene decolourises aqueous bromine.' }];
