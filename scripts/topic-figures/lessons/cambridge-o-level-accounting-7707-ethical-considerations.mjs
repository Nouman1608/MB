// Figure for Cambridge O Level Accounting 7707, Ethical considerations: the five fundamental principles and how to spot each.
import { fig, table, note } from '../cambridge-o-level-accounting-helpers.mjs';

export const slug = 'cambridge-o-level-accounting-7707-ethical-considerations';

export const figures = [
  { name: '01-five-principles', after: '## The five fundamental principles',
    svg: fig('The five fundamental principles', [
      table({ cols: [210, 330, 280], size: 16, rows: [
        ['Principle', 'What it requires', 'Spot it when'],
        ['Integrity', 'Being honest and straightforward in all work', 'A figure or record is knowingly false'],
        ['Objectivity', 'Not letting bias, conflicts of interest or pressure override judgement', 'A decision is swayed by a relationship, bias or pressure'],
        ['Professional competence and due care', 'Having the knowledge and skill needed and working carefully', 'Work is done without the right knowledge or proper care'],
        ['Confidentiality', 'Not disclosing or using work information unless there is a legal or professional duty', 'Private information is passed on or misused'],
        ['Professional behaviour', 'Obeying laws and regulations and avoiding conduct that discredits the profession', 'The law is broken or the profession is brought into disrepute'],
      ] }),
      note({ lines: ['One situation can breach several principles. Give a separate reason for each one you name.'], size: 16 }),
    ]),
    alt: 'The five fundamental principles of ethics for accountants. Integrity: being honest and straightforward; spot it when a figure or record is knowingly false. Objectivity: not letting bias, conflicts of interest or pressure override judgement; spot it when a decision is swayed by a relationship, bias or pressure. Professional competence and due care: having the knowledge and skill needed and working carefully; spot it when work is done without the right knowledge or proper care. Confidentiality: not disclosing or using work information unless there is a legal or professional duty; spot it when private information is passed on or misused. Professional behaviour: obeying laws and regulations and avoiding conduct that discredits the profession; spot it when the law is broken or the profession is brought into disrepute. One situation can breach several principles, so give a separate reason for each.',
    caption: 'The five principles, what each requires and the clue that points to each in a case.' },
];
