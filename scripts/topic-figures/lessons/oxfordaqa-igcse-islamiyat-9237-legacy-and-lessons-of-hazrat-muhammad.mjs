import { cards } from '../islamiyat-helpers.mjs';
export const slug = 'oxfordaqa-igcse-islamiyat-9237-legacy-and-lessons-of-hazrat-muhammad';
const c = (head, line) => ({ head, lines: [line] });
export const figures = [{
  name: '01-final-sermon', after: '## The Final Sermon', notesAfter: '## The Final Sermon',
  svg: cards('Teachings of the Final Sermon', {
    sub: 'At Arafat, 10 AH (632 CE); summaries, as reports vary',
    items: [
      c('Sanctity', 'Life, property and honour are sacred'),
      c('Trusts', 'Return what you have been trusted with'),
      c('Interest', 'Cancelled, starting with the Prophet\'s (pbuh) own family'),
      c('Revenge', 'Pre-Islamic blood feuds are ended'),
      c('Women', 'Treat them well; rights on both sides'),
      c('Equality', 'Only taqwa makes one person better than another'),
      c('Brotherhood', 'Muslims are brothers'),
      c('Guidance', 'Hold fast to the Qur\'an (and the Sunnah): wording reported by Sunni sources'),
      c('Worship', 'Prayer, fasting, Zakah, Hajj'),
      c('Passing it on', 'The present tell the absent'),
    ],
  }),
  alt: 'Ten teachings of the Final Sermon at Arafat: sanctity of life, property and honour; trusts; cancelling interest; ending revenge; treating women well; equality by taqwa; brotherhood; holding to the Qur\'an and Sunnah (the wording reported by Sunni sources); worship; passing the message on.',
  caption: 'The main teachings of the Final Sermon in summary.',
}];
