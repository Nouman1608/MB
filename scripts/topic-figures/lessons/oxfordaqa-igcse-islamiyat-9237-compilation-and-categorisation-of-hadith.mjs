import { table } from '../islamiyat-helpers.mjs';
export const slug = 'oxfordaqa-igcse-islamiyat-9237-compilation-and-categorisation-of-hadith';
export const figures = [{
  name: '01-four-categories', after: '## The four categories', notesAfter: '## The four categories',
  svg: table('The four categories of Hadith', {
    sub: 'Graded by testing the chain (Isnad) and the text (Matn)',
    head: ['Category', 'Key condition', 'Use'], widths: [22, 44, 34],
    rows: [
      [['Sahih', 'sound'], 'Complete chain; upright narrators with excellent memory; no hidden defect', 'Can be used for rulings'],
      [['Hasan', 'good'], 'As Sahih, but a narrator has a slightly weaker memory', 'Can be used for rulings'],
      [['Da\'if', 'weak'], 'A condition is missing: broken chain, doubtful narrator, defect', 'Not used for belief or halal and haram'],
      [['Maudu\'', 'fabricated'], 'Invented, or a known liar in the chain', 'Rejected'],
    ],
  }),
  alt: 'Table of Hadith categories. Sahih (sound): complete chain and excellent narrators; used for rulings. Hasan (good): one narrator slightly weaker in memory; used for rulings. Da\'if (weak): a condition missing; not used for belief or halal and haram. Maudu\' (fabricated): invented; rejected.',
  caption: 'What separates the four grades, and how each may be used.',
}];
