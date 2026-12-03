// Figure for Cambridge O Level Chemistry 5070, Acid-base titrations: apparatus and indicators.
import { C, t, tc, rect, line, path, tbl, finish, conical, lines } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-acid-base-titrations';
function fig() {
  const o = [];
  o.push(rect(50, 100, 360, 500, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(tc(230, 134, 'Titration apparatus', { size: 19, weight: 700, fill: C.tealDark }));
  const bx = 170, bw = 30;
  o.push(rect(bx, 160, bw, 190, '#e6eef6', C.ink, 3));
  o.push(rect(bx + 2, 215, bw - 4, 133, '#b9d3ea', 'none', 0));
  o.push(path(`M${bx + 3},215 Q${bx + bw / 2},222 ${bx + bw - 3},215`, { w: 2, stroke: C.blue }));
  for (let k = 0; k < 8; k++) o.push(line(bx, 178 + k * 22, bx + 8, 178 + k * 22, C.muted, 2));
  o.push(rect(bx + 6, 350, bw - 12, 16, C.mustard, C.ink, 2.5));
  o.push(rect(bx + bw - 4, 354, 30, 8, C.mustard, C.ink, 2.5));
  o.push(path(`M${bx + 10},366 L${bx + bw / 2},394 L${bx + bw - 10},366`, { w: 3 }));
  o.push(`<circle cx="${bx + bw / 2}" cy="402" r="4" fill="#b9d3ea" stroke="${C.blue}" stroke-width="1.5"/>`);
  o.push(t(236, 190, 'Burette: acid', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(t(236, 212, 'Read at eye level,', { size: 15 }));
  o.push(t(236, 232, 'bottom of the meniscus', { size: 15 }));
  conical(o, 185, 425, 44, 150, 110, '#f3e3a0', 0.45);
  o.push(rect(100, 535, 170, 14, '#ffffff', C.ink, 2.5));
  o.push(t(100, 576, 'White tile', { size: 15, weight: 700 }));
  o.push(t(268, 440, 'Conical flask:', { size: 16, weight: 700, fill: C.tealDark }));
  ['25.0 cm^3^ alkali from', 'a volumetric pipette', '+ 2–3 drops of', 'indicator'].forEach((s, i) => o.push(t(268, 462 + i * 20, s, { size: 15 })));
  o.push(rect(450, 100, 400, 500, C.tealLight, C.tealDark, 3, 14));
  o.push(t(466, 134, 'Indicators (acid added to alkali)', { size: 19, weight: 700, fill: C.tealDark }));
  const y = tbl(o, ['Indicator', 'Acid', 'Alkali', 'End-point'], [132, 84, 70, 100], [
    ['Methyl orange', 'red', 'yellow', 'yellow → orange'],
    ['Thymolphthalein', 'colourless', 'blue', 'blue → colourless'],
    ['Universal indicator', 'not used', 'not used', 'gradual change, no sharp end-point'],
  ], { x0: 460, y0: 156, size: 14, fill: '#ffffff' });
  let yy = lines(o, 466, y + 30, [['Memory hook: "Methyl orange ends orange."', { weight: 700, fill: C.tealDark }]], 370, { size: 16 }) + 10;
  lines(o, 466, yy, ['End-point: the first permanent colour change. Add acid while swirling, dropwise near the end-point.'], 370, { size: 15.5 });
  return finish(o, 600, 'Acid–base titration', ['Titre = final reading − initial reading. Burette readings: two decimal places, ending in 0 or 5, unit cm^3^. Use concordant titres (within 0.10 cm^3^) for the mean.']);
}
export const figures = [{
  name: '01-titration-apparatus', after: '## The apparatus and why each item is used', notesAfter: '## The method in eight steps',
  check: ['burette', 'white tile', 'Methyl orange', 'Thymolphthalein', 'concordant'], svg: fig(),
  alt: 'A burette holding acid stands above a conical flask on a white tile. The flask holds 25.0 cm³ of alkali measured with a volumetric pipette plus 2 to 3 drops of indicator. The burette is read at eye level at the bottom of the meniscus. A table lists indicators when acid is added to alkali: methyl orange is red in acid, yellow in alkali and changes yellow to orange at the end-point; thymolphthalein is colourless in acid, blue in alkali and changes blue to colourless; universal indicator is not used because it changes gradually with no sharp end-point.',
  caption: 'Titration set-up and the two indicators: stop at the first permanent colour change.' }];
