// Cambridge IGCSE Biology 0610 1.1: the seven characteristics of living organisms and their syllabus definitions.
import { C, grid, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'characteristics-of-living-organisms';
export const facts = ['change of position or place', 'chemical reactions in cells that break down nutrient molecules and release energy for metabolism', 'a permanent increase in size and dry mass', 'the processes that make more of the same kind of organism', 'in excess of requirements', 'energy, growth and development', 'detect and respond'];
export const figures = [{
  name: '01-seven-definitions', after: '## The seven definitions, word by word',
  svg: grid('The seven characteristics of living organisms', 'Syllabus definitions',
    ['Characteristic', 'Definition'],
    [['Movement', 'An action by an organism or part of an organism causing a change of position or place'],
     ['Respiration', 'The chemical reactions in cells that break down nutrient molecules and release energy for metabolism'],
     ['Sensitivity', 'The ability to detect and respond to changes in the internal or external environment'],
     ['Growth', 'A permanent increase in size and dry mass'],
     ['Reproduction', 'The processes that make more of the same kind of organism'],
     ['Excretion', 'The removal of the waste products of metabolism and substances in excess of requirements'],
     ['Nutrition', 'The taking in of materials for energy, growth and development']],
    [210, 690], { W: 960, size: 19 }),
  alt: 'A table of the seven characteristics of living organisms and their syllabus definitions. Movement: an action by an organism or part of an organism causing a change of position or place. Respiration: the chemical reactions in cells that break down nutrient molecules and release energy for metabolism. Sensitivity: the ability to detect and respond to changes in the internal or external environment. Growth: a permanent increase in size and dry mass. Reproduction: the processes that make more of the same kind of organism. Excretion: the removal of the waste products of metabolism and substances in excess of requirements. Nutrition: the taking in of materials for energy, growth and development.',
  caption: 'The seven characteristics of living organisms, each with its syllabus definition.',
}];
