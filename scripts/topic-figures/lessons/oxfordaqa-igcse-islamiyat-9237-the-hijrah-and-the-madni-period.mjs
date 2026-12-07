import { sequence } from '../islamiyat-helpers.mjs';
export const slug = 'oxfordaqa-igcse-islamiyat-9237-the-hijrah-and-the-madni-period';
const h = (head, text) => ({ head, text });
export const figures = [{
  name: '01-cause-and-effect', after: '## Timeline at a glance', notesAfter: '## Cause and effect chain',
  svg: sequence('What led to the Hijrah, and what followed', {
    sub: 'A chain of cause and effect',
    items: [
      h('Loss of protection', 'Deaths of Abu Talib and Khadija (RA); rejection at Ta\'if'),
      h('Contact at Aqaba', 'Men of the Khazraj meet the Prophet (pbuh); Islam spreads in Yathrib'),
      h('Two pledges of Aqaba', 'Mus\'ab (RA) sent to teach; then protection and an invitation'),
      h('Muslims leave in small groups', 'The Quraysh fear he will gather strength, and plot'),
      h('Departure and journey (622 CE)', 'The Prophet (pbuh) and Abu Bakr (RA) leave; Ali (RA) sleeps in the Prophet\'s (pbuh) bed'),
      h('Arrival', 'Quba mosque; entry into Madinah'),
      h('Building the community', 'Prophet\'s (pbuh) Mosque, brotherhood and the Charter of Madinah'),
    ],
  }),
  alt: 'Chain of events: loss of protection and rejection at Ta\'if; contact at Aqaba; two pledges; Muslims leave in groups and the Quraysh plot; the Prophet (pbuh) and Abu Bakr (RA) depart; arrival at Quba and Madinah; mosque, brotherhood and Charter.',
  caption: 'The chain from loss of protection in Makkah to a community in Madinah.',
}];
