// Figure for OxfordAQA IGCSE Chemistry 9202, A simple model of the atom: electron shells of sulfur (2,8,6).
import { C, t, tc, rect, shells, lines, finish } from './_oaqa-igcse-chem-9202-helpers.mjs';
export const slug = 'oxfordaqa-igcse-chemistry-9202-a-simple-model-of-the-atom';
function fig() {
  const o = [];
  o.push(rect(50, 100, 380, 400, '#ffffff', C.panelEdge, 2.5, 14));
  shells(o, 240, 300, [2, 8, 6], { r0: 40, step: 36, nucleus: 'S', nr: 24 });
  o.push(tc(240, 126, 'Sulfur, atomic number 16', { size: 18, weight: 700 }));
  o.push(tc(240, 478, 'Electronic structure 2,8,6', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(rect(460, 100, 390, 400, C.tealLight, C.tealDark, 3, 14));
  o.push(t(480, 136, 'How the shells fill (elements 1 to 20)', { size: 19, weight: 700, fill: C.tealDark }));
  let y = 172;
  y = lines(o, 480, y, ['Electrons fill the lowest energy levels first.'], 350, { size: 17 }) + 6;
  y = lines(o, 480, y, ['First shell: up to 2 electrons', 'Second shell: up to 8 electrons', 'Third shell: 8 electrons before the fourth shell starts to fill (elements 19 and 20)'], 350, { size: 17 }) + 8;
  o.push(rect(480, y, 350, 94, '#ffffff', C.panelEdge, 2.5, 10));
  o.push(t(496, y + 30, 'Check the sulfur diagram', { size: 17, weight: 700 }));
  o.push(t(496, y + 58, '2 + 8 + 6 = 16', { size: 20, weight: 700, fill: C.rust }));
  o.push(t(496, y + 82, 'The numbers add up to the atomic number.', { size: 15 }));
  return finish(o, 500, 'Electron shells of an atom', ['Each dot is one electron; the number on each circle matches the comma-separated structure.']);
}
export const figures = [{
  name: '01-sulfur-electron-shells', after: '## Electronic structure (statement i)', svg: fig(),
  alt: 'Shell diagram of a sulfur atom, atomic number 16, with 2 electrons on the first circle, 8 on the second and 6 on the third, giving the electronic structure 2,8,6. Beside it, the filling rule: lowest energy levels first, up to 2 in the first shell and up to 8 in the second, and 8 in the third before the fourth starts to fill. The check 2 + 8 + 6 = 16 shows the numbers add up to the atomic number.',
  caption: 'Sulfur, 2,8,6: the electrons on the shells add up to the atomic number.' }];
