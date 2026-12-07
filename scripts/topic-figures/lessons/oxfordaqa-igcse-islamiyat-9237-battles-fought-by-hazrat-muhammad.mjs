import { sequence } from '../islamiyat-helpers.mjs';
export const slug = 'oxfordaqa-igcse-islamiyat-9237-battles-fought-by-hazrat-muhammad';
const ev = (tag, head, text) => ({ tag, head, text });
export const figures = [{
  name: '01-sequence', after: '## The big picture: from defence to forgiveness', notesAfter: '## The sequence in one table',
  svg: sequence('From Badr to the Farewell Pilgrimage', {
    sub: 'Order of events, AH / CE (not drawn to scale)', tagW: 150, arrows: false,
    items: [
      ev('2 AH 624', 'Badr', 'Muslim victory; the "criterion" (Furqan)'),
      ev('3 AH 625', 'Uhud', 'Heavy losses; the archers disobeyed; patience'),
      ev('5 AH 627', 'The Trench', 'Siege fails; Salman\'s plan'),
      ev('6 AH 628', 'Hudaibiyah', 'Ten-year truce; "clear conquest"'),
      ev('7 AH 628', 'Khaibar', 'Muslim victory; a threat removed'),
      ev('8 AH 630', 'Fath-e-Makkah', 'Almost bloodless; idols removed; general amnesty'),
      ev('8 AH 630', 'Hunayn', 'Ambush, then victory; pride in numbers rebuked'),
      ev('9 AH 630-631', 'Aam ul wafood', 'The Year of Delegations'),
      ev('10 AH 632', 'Farewell Pilgrimage', 'Final Sermon; the message complete'),
    ],
  }),
  alt: 'Sequence of events: Badr 2 AH, Uhud 3 AH, the Trench 5 AH, Hudaibiyah 6 AH, Khaibar 7 AH, Fath-e-Makkah 8 AH, Hunayn 8 AH, Aam ul wafood 9 AH and the Farewell Pilgrimage 10 AH, each with its outcome.',
  caption: 'The order of the nine events with the outcome or importance of each.',
}];
