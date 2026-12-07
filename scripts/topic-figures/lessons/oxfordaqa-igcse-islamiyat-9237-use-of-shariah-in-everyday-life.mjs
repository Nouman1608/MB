import { table } from '../islamiyat-helpers.mjs';
export const slug = 'oxfordaqa-igcse-islamiyat-9237-use-of-shariah-in-everyday-life';
export const figures = [{
  name: '01-five-grades', after: '## Shariah as a complete way of life', notesAfter: '## The five grades of action',
  svg: table('The five grades of action', {
    sub: 'From required to forbidden',
    head: ['Grade', 'Meaning', 'Example'], widths: [30, 28, 42],
    rows: [
      ['Wajib / fard', 'Required', 'Five daily prayers'],
      ['Mustahabb', 'Recommended', 'Voluntary fasts'],
      ['Mubah', 'Permitted', 'Choosing a colour of clothes'],
      ['Makruh', 'Disliked', 'Wasting water'],
      ['Haram', 'Forbidden', 'Pork, alcohol, interest'],
    ],
    note: ['Basic rule: everything is halal unless a text forbids it.', 'The Hanafi school distinguishes fard from wajib.'],
  }),
  alt: 'The five grades of action from required to forbidden: wajib or fard, mustahabb, mubah, makruh and haram, each with an example. The Hanafi school distinguishes fard from wajib.',
  caption: 'The scale used to judge everyday actions.',
}];
