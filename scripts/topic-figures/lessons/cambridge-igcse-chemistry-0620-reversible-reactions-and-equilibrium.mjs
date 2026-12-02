// Hydrated and anhydrous compounds: the two Core reversible reactions (0620 6.3).
import { C, t, rect, arrow, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-reversible-reactions-and-equilibrium';
function fig() {
  const o = [];
  const rows = [
    { y: 110, a: 'CuSO₄·5H₂O', ac: 'blue', acf: '#3f7fd0', b: 'CuSO₄', bc: 'white', bcf: '#ffffff', w: '5H₂O', test: 'Test for water: white anhydrous CuSO₄ turns blue.' },
    { y: 362, a: 'CoCl₂·6H₂O', ac: 'pink', acf: '#f0a5c0', b: 'CoCl₂', bc: 'blue', bcf: '#3f7fd0', w: '6H₂O', test: 'Test for water: blue anhydrous CoCl₂ turns pink.' },
  ];
  rows.forEach((r) => {
    o.push(rect(40, r.y, 820, 240, '#ffffff', C.panelEdge, 2.5, 14));
    o.push(rect(95, r.y + 30, 70, 70, r.acf, C.ink, 3, 10));
    o.push(t(130, r.y + 150, r.a, { size: 22, weight: 700, anchor: 'middle' }));
    o.push(t(130, r.y + 176, `hydrated: ${r.ac}`, { size: 16, anchor: 'middle', fill: C.muted }));
    o.push(t(300, r.y + 38, 'heat: water driven off', { size: 15, anchor: 'middle', fill: C.rust, weight: 700 }));
    o.push(arrow(215, r.y + 52, 385, r.y + 52, { color: C.rust, marker: 'ahR', w: 4 }));
    o.push(arrow(385, r.y + 90, 215, r.y + 90, { color: C.blue, w: 4 }));
    o.push(t(300, r.y + 120, 'add water: mixture warms up', { size: 15, anchor: 'middle', fill: C.blue, weight: 700 }));
    o.push(rect(435, r.y + 30, 70, 70, r.bcf, C.ink, 3, 10));
    o.push(t(470, r.y + 150, r.b, { size: 22, weight: 700, anchor: 'middle' }));
    o.push(t(470, r.y + 176, `anhydrous: ${r.bc}`, { size: 16, anchor: 'middle', fill: C.muted }));
    o.push(t(560, r.y + 78, '+', { size: 30, weight: 700, anchor: 'middle' }));
    o.push(t(640, r.y + 78, r.w, { size: 26, weight: 700, anchor: 'middle' }));
    o.push(t(730, r.y + 78, 'reversible', { size: 17, fill: C.muted }));
    o.push(t(70, r.y + 218, r.test, { size: 16, weight: 700 }));
  });
  return done(o, 640, 'Hydrated and anhydrous compounds');
}
export const figures = [{
  name: '01-hydrated-and-anhydrous', after: '## The two Core examples', svg: fig(),
  alt: 'Two reversible reactions. Hydrated copper(II) sulfate, CuSO4.5H2O, is blue; heating drives off water to give white anhydrous CuSO4 plus 5H2O, and adding water reverses it with the mixture warming up. Hydrated cobalt(II) chloride, CoCl2.6H2O, is pink; heating gives blue anhydrous CoCl2 plus 6H2O. Test for water: white anhydrous copper(II) sulfate turns blue; blue anhydrous cobalt(II) chloride turns pink.',
  caption: 'Heating drives water off a hydrated salt; adding water reverses the change, which makes a test for water.' }];
