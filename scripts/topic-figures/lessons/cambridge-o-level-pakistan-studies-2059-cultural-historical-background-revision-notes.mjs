import * as H from '../history-pakistan-helpers.mjs';
export const slug = 'cambridge-o-level-pakistan-studies-2059-cultural-historical-background-revision-notes';
export const figures = H.figure({
  name: '01-section-1-timeline', after: '## Key Question 5: Urdu and regional languages',
  title: 'Section 1 key dates, 1707 to 1920', sub: 'Colour shows which Key Question each date belongs to',
  alt: 'Timeline from 1707 to 1920 colour-coded by Key Question: religious thinkers (1761, 1826, 1831), Mughal decline and British expansion (1707, 1739, 1757, 1849, 1856), the War of 1857-58 and its results (1857, 1858, 1861), and Sir Syed and the language question (1867, 1875, 1885, 1900, 1920).',
  caption: 'The main dated events from Key Questions 1 to 4 in order, with the language question starting in 1867.',
}, (add) => {
  add((y) => H.legend(y, [['KQ1 thinkers', 'mustard'], ['KQ2 decline', 'rust'], ['KQ3 war of 1857-58', 'blue'], ['KQ4 Sir Syed', 'teal']]), 18);
  add((y) => H.timeline(y, [
    ['After 1707', 'Weak, short-lived successors of Aurangzeb', 'rust'],
    ['1739', 'Nadir Shah sacks Delhi', 'rust'],
    ['1757', 'Plassey: the Company gains Bengal', 'rust'],
    ['1761', 'Abdali defeats the Marathas at Panipat', 'mustard'],
    ['1826', 'Syed Ahmad Barelvi declares jihad against the Sikhs', 'mustard'],
    ['1831', 'Barelvi killed at Balakot', 'mustard'],
    ['1849', 'Annexation of the Punjab', 'rust'],
    ['1856', 'Annexation of Awadh', 'rust'],
    ['1857', 'Mutiny at Meerut; march on Delhi', 'blue'],
    ['1858', 'Government of India Act: rule passes to the Crown', 'blue'],
    ['1861', 'Indian Councils Act', 'blue'],
    ['1867', 'Hindi-Urdu Controversy begins in Benares', 'teal'],
    ['1875', "Sir Syed's college opens as a school", 'teal'],
    ['1885', 'Congress founded: the body Sir Syed advised Muslims to stay out of', 'teal'],
    ['1900', 'MacDonnell allows Hindi officially alongside Urdu', 'teal'],
    ['1920', 'The college becomes Aligarh Muslim University', 'teal'],
  ]));
});
