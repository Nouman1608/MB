import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-manipulate-data-20-2';
export const figures = [fig({
  name: '01-operators', after: '### Comparison operators',
  title: 'Comparison operators and task wording',
  alt: 'A table of six comparison operators with their meaning and the task wording that needs each. = is equal to: is, exactly. <> is not equal to: is not, other than. > is greater than: more than, over, above. < is less than: less than, under, below. >= is greater than or equal to: at least, or more. <= is less than or equal to: at most, or less, up to.',
  caption: 'The six comparison operators and the words in a task that call for each.',
}, () => tableBody([150, 330, 380], ['Operator', 'Meaning', 'Task wording that needs it'], [
  ['=', 'equal to', '"is", "exactly"'],
  ['<>', 'not equal to', '"is not", "other than"'],
  ['>', 'greater than', '"more than", "over", "above"'],
  ['<', 'less than', '"less than", "under", "below"'],
  ['>=', 'greater than or equal to', '"at least", "or more"'],
  ['<=', 'less than or equal to', '"at most", "or less", "up to"'],
], { size: 20 }))];
