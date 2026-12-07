import { table } from '../islamiyat-helpers.mjs';
export const slug = 'oxfordaqa-igcse-islamiyat-9237-salah';
export const figures = [{
  name: '01-five-daily-prayers', after: '## How Muslims pray', notesAfter: '## Five prayers',
  svg: table('The five daily prayers', {
    head: ['Prayer', 'Time', 'Fard rak\'ahs'], widths: [25, 48, 27],
    rows: [
      ['Fajr', 'Dawn to sunrise', '2'],
      ['Zuhr', 'After midday', '4'],
      ['Asr', 'Afternoon', '4'],
      ['Maghrib', 'After sunset', '3'],
      ['Isha', 'Night', '4'],
      ['Total', 'In one day', '17'],
    ],
    note: ['Jummah replaces Zuhr on Friday.', 'Shi\'a Muslims often combine Zuhr/Asr and Maghrib/Isha; most Sunnis keep five separate times.'],
  }),
  alt: 'The five daily prayers with times and compulsory rak\'ahs: Fajr 2, Zuhr 4, Asr 4, Maghrib 3, Isha 4, a total of 17. Jummah replaces Zuhr on Friday.',
  caption: 'Times and compulsory units of the five daily prayers.',
}];
