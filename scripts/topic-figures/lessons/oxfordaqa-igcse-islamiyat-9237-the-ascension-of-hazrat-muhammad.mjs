import { sequence } from '../islamiyat-helpers.mjs';
export const slug = 'oxfordaqa-igcse-islamiyat-9237-the-ascension-of-hazrat-muhammad';
const h = (head, text) => ({ head, text });
export const figures = [{
  name: '01-isra-and-miraj', after: '## Return and the response of the Quraysh', notesAfter: '## Timeline of the night',
  svg: sequence('Isra and Mi\'raj: the order of events', {
    numbered: true,
    items: [
      h('Jibril (AS) comes', 'The Prophet\'s (pbuh) heart is washed with Zamzam water'),
      h('Isra: the night journey', 'Buraq carries him from al-Masjid al-Haram to al-Masjid al-Aqsa'),
      h('Prayer at al-Aqsa', 'He leads the prophets in prayer'),
      h('Mi\'raj: the ascent', 'Through the seven heavens, meeting prophets'),
      h('Sidrat al-Muntaha', 'Allah speaks to him; he is shown Paradise and the Fire'),
      h('Five daily prayers', 'Commanded after the number is reduced from fifty'),
      h('Return', 'To Makkah the same night'),
    ],
    note: 'Most scholars hold the journey was in body and spirit; some hold it was a vision or spiritual journey.',
  }),
  alt: 'Sequence of the Isra and Mi\'raj: Jibril (AS) comes; journey from al-Masjid al-Haram to al-Masjid al-Aqsa; prayer with the prophets; ascent through seven heavens; Sidrat al-Muntaha; five daily prayers; return to Makkah.',
  caption: 'The night journey and the ascent in order.',
}];
