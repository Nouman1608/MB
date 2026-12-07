import { sequence } from '../islamiyat-helpers.mjs';
export const slug = 'oxfordaqa-igcse-islamiyat-9237-the-call-to-prophethood-nabuat';
const h = (head, text) => ({ head, text });
export const figures = [{
  name: '01-call-sequence', after: '## The pause and the continuing revelation', notesAfter: '## Sequence of events',
  svg: sequence('The call to prophethood: sequence', {
    sub: 'Hazrat Muhammad (pbuh): about 610 CE, in Ramadhan', numbered: true,
    items: [
      h('Retreat in the Cave of Hira', 'Jibril (AS) appears: "Iqra"'),
      h('"I am not one who can read"', 'Said three times; each time Jibril (AS) holds him and releases him'),
      h('First verses', 'Jibril (AS) recites 96:1-5'),
      h('Return home', 'Khadija (RA) comforts him and believes him'),
      h('Waraqa ibn Nawfal', 'Confirms the revelation and warns of opposition'),
      h('Pause (fatrah), then revelation resumes', '74:1-2: "arise and warn"'),
    ],
  }),
  alt: 'Sequence of the call of Hazrat Muhammad (pbuh): retreat in the Cave of Hira; Jibril (AS) says Iqra three times; 96:1-5 recited; Khadija (RA) comforts and believes him; Waraqa confirms and warns; after a pause revelation resumes with 74:1-2.',
  caption: 'From the Cave of Hira to the resumption of revelation.',
}];
