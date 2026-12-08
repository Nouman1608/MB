import { sequence } from '../islamiyat-helpers.mjs';
export const slug = 'oxfordaqa-igcse-islamiyat-9237-hajj';
const e = (tag, head, text) => ({ tag, head, text });
export const figures = [{
  name: '01-rites-in-order', after: '## The rites of Hajj in order', notesAfter: '## The rites in order',
  svg: sequence('The rites of Hajj in order', {
    sub: 'Days of Dhul Hijjah', tagW: 150,
    items: [
      e('Arrival', 'Makkah', 'Ihram (entered at the Meeqat); Tawaf; Sa\'i'),
      e('8th', 'Mina', 'Prayer and worship in tents'),
      e('9th', 'Arafat', 'Stand from noon to sunset'),
      e('9th night', 'Muzdalifah', 'Maghrib and Isha together; gather pebbles'),
      e('10th', 'Mina and Makkah', 'Stone the large pillar; sacrifice; shave or trim hair; Tawaf al-Ifadah'),
      e('11th to 13th', 'Mina', 'Stone the three pillars'),
      e('Leaving', 'Makkah', 'Farewell Tawaf'),
    ],
  }),
  alt: 'Flow of the Hajj rites: Ihram, Tawaf and Sa\'i at Makkah; 8th Mina; 9th Arafat; night at Muzdalifah; 10th stoning, sacrifice, hair cutting and Tawaf al-Ifadah; 11th to 13th stoning at Mina; farewell Tawaf.',
  caption: 'Where pilgrims go and what they do, day by day.',
}];
