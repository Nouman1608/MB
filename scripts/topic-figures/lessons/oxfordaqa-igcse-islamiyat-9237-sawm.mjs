import { table } from '../islamiyat-helpers.mjs';
export const slug = 'oxfordaqa-igcse-islamiyat-9237-sawm';
export const figures = [{
  name: '01-who-fasts', after: '## Rulings', notesAfter: '## Rulings in a table',
  svg: table('Fasting in Ramadhan: who and what is owed', {
    head: ['Person', 'Ruling'], widths: [46, 54],
    rows: [
      ['Healthy adult Muslim', 'Must fast'],
      ['Temporary illness; travel; menstruation or post-natal bleeding', 'Qada: make up the days'],
      ['Permanently ill or very old', 'Fidya: feed a poor person for each day'],
      ['Pregnant or breastfeeding', 'May delay if harm is feared; make up the days (some scholars add fidya)'],
      ['Children', 'Not obliged before puberty'],
    ],
  }),
  alt: 'Rulings on fasting: healthy adults must fast; the temporarily ill, travellers and those menstruating or bleeding after birth make up the days (qada); the permanently ill or very old give fidya; pregnant or breastfeeding women may delay; children are not obliged before puberty.',
  caption: 'Who must fast, who makes up days later (qada) and who gives fidya.',
}];
