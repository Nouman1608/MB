import { sequence } from '../islamiyat-helpers.mjs';
export const slug = 'oxfordaqa-igcse-islamiyat-9237-early-life-of-hazrat-muhammad';
const e = (tag, head) => ({ tag, head });
export const figures = [{
  name: '01-early-life-timeline', after: '## Birth and family', notesAfter: '## Timeline',
  svg: sequence('Early life of Hazrat Muhammad (pbuh)', {
    sub: 'By age (traditional, approximate; not to scale)', tagW: 160, arrows: false,
    items: [
      e('Before birth', 'Father Abdullah dies'),
      e('Birth, c. 570', 'Year of the Elephant, Makkah'),
      e('Infancy', 'With the wet-nurse Halimah in the desert'),
      e('About 6', 'Mother Aminah dies at Abwa'),
      e('About 6 to 8', 'In the care of grandfather Abdul Mutalib'),
      e('About 8', 'Uncle Abu Talib becomes guardian'),
      e('About 12', 'Caravan to Syria; meets the monk Bahira'),
      e('Youth', 'Shepherd; joins the Hilf al-Fudul'),
      e('About 25', 'Trades for Khadija (RA) and marries her'),
      e('About 35', 'Settles the Black Stone dispute'),
      e('About 40', 'Call to prophethood (610 CE)'),
    ],
  }),
  alt: 'Timeline of the early life by age: father dies before birth; born about 570 CE; wet-nurse Halimah; mother dies at about six; grandfather Abdul Mutalib; uncle Abu Talib at about eight; Syria and Bahira at twelve; marriage to Khadija (RA) at twenty-five; Black Stone at thirty-five; call at forty.',
  caption: 'The order of events from before his birth to the call to prophethood.',
}];
