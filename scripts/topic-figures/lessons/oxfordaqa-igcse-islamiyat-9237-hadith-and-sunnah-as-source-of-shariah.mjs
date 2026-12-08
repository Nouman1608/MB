import { branches } from '../islamiyat-helpers.mjs';
export const slug = 'oxfordaqa-igcse-islamiyat-9237-hadith-and-sunnah-as-source-of-shariah';
export const figures = [{
  name: '01-hadith-and-quran', after: '## The Qur\'an and the Hadith: how they relate', notesAfter: '## How the Hadith relates to the Qur\'an',
  svg: branches('How the Hadith relates to the Qur\'an', {
    root: { head: 'The Qur\'an first, the Sunnah second', text: 'The Sunnah cannot contradict the Qur\'an' },
    items: [
      { head: 'Explains: gives the detail of general commands', text: 'Example: "Pray as you have seen me praying" (Bukhari 631)' },
      { head: 'Specifies: limits or clarifies a general rule', text: 'Example: a murderer does not inherit from his victim' },
      { head: 'Adds: guidance not stated in the Qur\'an', text: 'Example: a woman and her paternal aunt may not be married together' },
      { head: 'Confirms: repeats and reinforces its teaching', text: 'Example: honesty, kindness, prayer, fasting' },
    ],
  }),
  alt: 'The Qur\'an is first and the Sunnah second. The Hadith explains general commands, specifies or limits rules, adds guidance not stated in the Qur\'an and confirms its teaching, with an example of each.',
  caption: 'Four roles of the Hadith in relation to the Qur\'an, each with an example.',
}];
