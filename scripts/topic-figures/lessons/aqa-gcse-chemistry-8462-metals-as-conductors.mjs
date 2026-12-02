// Figure for AQA GCSE Chemistry 8462, Metals as conductors: what carries the charge in each type of substance.
import { tableRows, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-metals-as-conductors';
function fig() {
  const o = [];
  const y = tableRows(o, ['Substance', 'Free-moving charged particles', 'Conducts electricity?'], [250, 300, 250], [
    ['Metal', 'Delocalised electrons', 'Yes, solid and molten'],
    ['Ionic compound', 'Ions, only when molten or dissolved', 'Only when molten or dissolved'],
    ['Small molecules', 'None', 'No'],
    ['Giant covalent (diamond, silicon dioxide)', 'None', 'No'],
    ['Graphite', 'Delocalised electrons', 'Yes'],
  ], { y0: 104, size: 17 });
  return finish(o, y, 'What carries the charge?', ['Metals conduct because delocalised electrons carry the electrical charge through the metal and transfer thermal energy. The positive ions stay in place.']);
}
export const figures = [{
  name: '01-conduction-compared', after: '## Comparing metals with other substances', svg: fig(),
  alt: 'Table comparing conduction. Metal: delocalised electrons are free to move, so it conducts electricity when solid and when molten. Ionic compound: ions are free to move only when molten or dissolved, so it conducts only then. Small molecules: no free charged particles, no conduction. Giant covalent structures such as diamond and silicon dioxide: no free charged particles, no conduction. Graphite: delocalised electrons, so it conducts.',
  caption: 'Metals and graphite conduct with delocalised electrons; ionic compounds conduct only when molten or dissolved.' }];
