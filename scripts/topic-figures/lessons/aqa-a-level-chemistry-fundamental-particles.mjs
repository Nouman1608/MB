// Extra figure (06) for the AQA A-level Chemistry fundamental particles lesson, built from the 7405 revision notes:
// the three particles and the charge counting rule. (Figures 01-05 on that lesson were made earlier.)
import { C, t, tc, rect, tbl, finish } from './_aqa-chem-c02-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-fundamental-particles';
function fig() {
  const o = [];
  o.push(t(50, 128, 'The three particles', { size: 20, weight: 700, fill: C.tealDark }));
  let y = tbl(o, ['Particle', 'Location', 'Relative charge', 'Relative mass'], [210, 250, 190, 150], [
    ['Proton', 'Nucleus', '+1', '1'], ['Neutron', 'Nucleus', '0', '1'], ['Electron', 'Outside the nucleus', '−1', '1/1840']], { x0: 50, y0: 142, size: 18 });
  o.push(t(50, y + 44, 'Charge counting rule: overall charge = protons − electrons', { size: 20, weight: 700, fill: C.tealDark }));
  y = tbl(o, ['Species', 'Protons', 'Electrons', 'Overall charge'], [210, 190, 190, 210], [
    ['O²⁻', '8', '10', '8 − 10 = 2−'], ['K⁺', '19', '18', '19 − 18 = 1+'], ['Br⁻', '35', '36', '35 − 36 = 1−'], ['Cu²⁺', '29', '27', '29 − 27 = 2+']], { x0: 50, y0: y + 58, size: 18 });
  return finish(o, y, 'Counting charge from protons and electrons', ['Neutrons never change the charge. Change the protons and you change the element; change the neutrons and you change the isotope; change the electrons and you make an ion.']);
}
export const figures = [{
  name: '06-notes-charge-counting', after: '### Charge in atoms and ions', svg: fig(),
  alt: 'Two tables. The three particles: proton in the nucleus with relative charge plus 1 and relative mass 1; neutron in the nucleus with charge 0 and mass 1; electron outside the nucleus with charge minus 1 and mass 1 over 1840. Charge counting, overall charge equals protons minus electrons: O2- has 8 protons and 10 electrons, 2-; K+ has 19 and 18, 1+; Br- has 35 and 36, 1-; Cu2+ has 29 and 27, 2+.',
  caption: 'Overall charge = protons − electrons: O²⁻ (8, 10), K⁺ (19, 18), Br⁻ (35, 36), Cu²⁺ (29, 27).' }];
