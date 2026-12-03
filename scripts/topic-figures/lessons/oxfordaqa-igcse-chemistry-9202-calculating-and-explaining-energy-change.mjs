// Figure for OxfordAQA IGCSE Chemistry 9202, Calculating and explaining energy change: bond energies for 2HBr -> H2 + Br2.
import { C, t, tc, rect, line, lines, finish } from './_oaqa-igcse-chem-9202-helpers.mjs';
import { dash as dsh } from '../shapes.mjs';
export const slug = 'oxfordaqa-igcse-chemistry-9202-calculating-and-explaining-energy-change';
function fig() {
  const o = []; const base = 440, k = 0.32;
  const h1 = Math.round(732 * k), h2 = Math.round(629 * k);
  o.push(line(50, base, 460, base, C.ink, 3));
  o.push(rect(70, base - h1, 150, h1, '#f3d9c8', C.rust, 3, 6));
  o.push(rect(280, base - h2, 150, h2, '#dfe9f6', C.blue, 3, 6));
  o.push(tc(145, base - h1 - 14, '732 kJ', { size: 22, weight: 700, fill: C.rust }));
  o.push(tc(355, base - h2 + 36, '629 kJ', { size: 22, weight: 700, fill: C.blue }));
  o.push(tc(145, base - h1 / 2 - 8, 'Bonds broken', { size: 18, weight: 700 }));
  o.push(tc(145, base - h1 / 2 + 16, '2 H–Br', { size: 18 }));
  o.push(tc(355, base - h2 / 2 - 8, 'Bonds formed', { size: 18, weight: 700 }));
  o.push(tc(355, base - h2 / 2 + 16, 'H–H + Br–Br', { size: 18 }));
  o.push(dsh(220, base - h1, 450, base - h1, C.rust, 2));
  o.push(`<line x1="450" y1="${base - h1}" x2="450" y2="${base - h2 - 2}" stroke="${C.tealDark}" stroke-width="3.5"/>`);
  o.push(t(460, base - (h1 + h2) / 2 + 7, '+103 kJ', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(rect(580, 110, 270, 360, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(596, 146, '2HBr → H₂ + Br₂', { size: 20, weight: 700 }));
  let y = 182;
  y = lines(o, 596, y, ['Broken: 2(366) = 732 kJ', 'Formed: 436 + 193 = 629 kJ'], 235, { size: 17 }) + 10;
  y = lines(o, 596, y, [['Energy change = broken − formed', { weight: 700 }], '732 − 629 = +103 kJ'], 235, { size: 17 }) + 10;
  lines(o, 596, y, [['Positive, so endothermic: more energy to break bonds than is released forming them.', { fill: C.tealDark }]], 235, { size: 16 });
  return finish(o, 470, 'Bond energies and energy change', ['Bond energies in kJ/mol: H–Br 366, H–H 436, Br–Br 193. Bars are drawn to the same scale.']);
}
export const figures = [{
  name: '01-bond-energy-balance', after: '## Bond energies (3.9.2 e to g)', svg: fig(),
  alt: 'Two bars compare energy for the reaction 2HBr → H₂ + Br₂. Bonds broken, 2 H–Br, take in 2(366) = 732 kJ. Bonds formed, H–H plus Br–Br, release 436 + 193 = 629 kJ. Energy change = broken minus formed = 732 − 629 = +103 kJ, which is positive, so the reaction is endothermic because more energy is needed to break bonds than is released forming them.',
  caption: 'Energy change = energy to break bonds − energy released forming bonds.' }];
