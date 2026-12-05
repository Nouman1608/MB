// The four lenses (revision notes 4.8.1), copied from the notes' table.
import { tableFig } from '../aqa-a-cs-helpers.mjs';
export const slug = 'aqa-a-level-computer-science-7517-moral-ethical-legal-cultural-issues';
export const keys = ['Moral', 'Ethical', 'Legal', 'Cultural'];
const rows = [
  ['Lens', 'Asks', 'Keywords'],
  ['Moral (individual)', 'What is right or wrong for a person?', 'honesty, consent, conscience, whistleblowing'],
  ['Ethical (social)', 'What is fair for groups and society?', 'fairness, bias, access, accountability, jobs'],
  ['Legal', 'What do laws require or forbid?', 'data protection, misuse, copyright, interception'],
  ['Cultural', "How does it fit different communities' values?", 'privacy norms, language, censorship, customs'],
];
export const figures = [{
  name: '01-four-lenses',
  after: '## The four lenses',
  svg: tableFig('The four lenses on computing issues', [190, 310, 340], rows, { size: 18, aligns: ['l', 'l', 'l'], bold: (r, c) => c === 0 && r > 0, foot: ['Use one or more lenses to structure a discussion answer.'] }),
  alt: 'Table of four lenses. Moral (individual): what is right or wrong for a person; honesty, consent, conscience, whistleblowing. Ethical (social): what is fair for groups and society; fairness, bias, access, accountability, jobs. Legal: what do laws require or forbid; data protection, misuse, copyright, interception. Cultural: how does it fit different communities values; privacy norms, language, censorship, customs.',
  caption: 'Four lenses for discussing computing issues: moral, ethical, legal and cultural.',
}];
