// The one test for physical and chemical change (0620 6.1).
import { C, t, rect, arrow, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-physical-and-chemical-changes';
function fig() {
  const o = [];
  o.push(rect(250, 100, 400, 70, C.cream, C.olive, 3.5, 16));
  o.push(t(450, 144, 'Has a new substance formed?', { size: 24, weight: 700, anchor: 'middle' }));
  o.push(arrow(380, 172, 240, 220, { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(arrow(520, 172, 660, 220, { color: C.tealDark, marker: 'ahT', w: 4 }));
  o.push(t(300, 190, 'Yes', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(600, 190, 'No', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const side = (x, head, edge, fill, particles, ex, ev, flat) => {
    o.push(rect(x, 226, 400, 430, '#ffffff', edge, 3, 14));
    o.push(rect(x, 226, 400, 56, fill, edge, 3, 14));
    o.push(t(x + 200, 262, head, { size: 22, weight: 700, anchor: 'middle', fill: edge }));
    wtext(o, x + 20, 312, particles, 360, { size: 16, weight: 700 });
    o.push(t(x + 20, 372, ev ? 'Evidence (confirm a new substance)' : 'Examples', { size: 15, weight: 700, fill: C.muted }));
    let y = 396;
    if (flat) wtext(o, x + 20, y, ex.join(', '), 360, { size: 16 }); else (ev || ex).forEach((s) => { y = wtext(o, x + 20, y, '• ' + s, 360, { size: 16 }) + 2; });
    if (ev) {
      o.push(t(x + 20, y + 24, 'Examples', { size: 15, weight: 700, fill: C.muted }));
      wtext(o, x + 20, y + 48, ex.join(', '), 360, { size: 16 });
    }
  };
  side(40, 'Chemical change', C.rust, '#f3d9c8', 'Bonds broken, atoms rearranged, bonds made: new particles form.',
    ['combustion', 'neutralisation', 'displacement', 'thermal decomposition', 'cracking', 'fermentation', 'electrolysis', 'rusting'],
    ['gas given off (fizzing)', 'precipitate forms', 'permanent colour change', 'temperature change from the reaction', 'light given out']);
  side(460, 'Physical change', C.tealDark, C.tealLight, 'Same particles; only their arrangement, spacing or movement changes.',
    ['melting', 'boiling', 'condensing', 'sublimation', 'dissolving', 'filtration', 'crystallisation', 'distillation', 'chromatography'], null, true);
  o.push(t(450, 690, 'Mass is conserved in both kinds of change, so it is not a difference between them.', { size: 16, anchor: 'middle', fill: C.muted }));
  return done(o, 716, 'Physical or chemical change?');
}
export const figures = [{
  name: '01-physical-or-chemical', after: '## The core difference', svg: fig(),
  alt: 'A decision diagram. The question is: has a new substance formed? If yes it is a chemical change: bonds broken, atoms rearranged, bonds made and new particles form; evidence includes gas given off, a precipitate, a permanent colour change, a temperature change from the reaction and light given out; examples include combustion, neutralisation, displacement, thermal decomposition, cracking, fermentation, electrolysis and rusting. If no it is a physical change: same particles with a new arrangement, spacing or movement; examples include melting, boiling, condensing, sublimation, dissolving, filtration, crystallisation, distillation and chromatography. Mass is conserved in both.',
  caption: 'One test separates the two kinds of change: has a new substance formed?' }];
