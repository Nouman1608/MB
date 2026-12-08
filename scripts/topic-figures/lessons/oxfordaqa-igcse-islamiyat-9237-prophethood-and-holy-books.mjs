import { table } from '../islamiyat-helpers.mjs';
export const slug = 'oxfordaqa-igcse-islamiyat-9237-prophethood-and-holy-books';
export const figures = [{
  name: '01-holy-books', after: '## Holy books', notesAfter: '## The holy books',
  svg: table('The holy books and their prophets', {
    head: ['Book', 'Prophet', 'Key facts'], widths: [22, 34, 44],
    rows: [
      ['Suhuf', 'Ibraheem (AS)', 'Scrolls; 87:18-19'],
      ['Tawrat', 'Musa (AS)', '"guidance and light" (5:44)'],
      ['Zabur', 'Dawud (AS)', 'Psalms of praise; 4:163'],
      ['Injil', 'Isa (AS)', '"guidance and light" (5:46)'],
      ['Qur\'an', 'Muhammad (pbuh)', 'Final and preserved; 15:9'],
    ],
    note: 'Muslims believe the earlier books came from Allah and that parts of the texts were changed or lost; the Qur\'an confirms them and is a criterion over them (5:48).',
  }),
  alt: 'Table of holy books: Suhuf to Ibraheem (AS), Tawrat to Musa (AS), Zabur to Dawud (AS), Injil to Isa (AS) and the Qur\'an to Muhammad (pbuh), with a key fact and reference for each.',
  caption: 'Each book, the prophet who received it and a reference to learn.',
}];
