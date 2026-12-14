/**
 * D-569 -- courses and flashcard decks still on a syllabus edition whose last
 * exam year has passed. scripts/validate-syllabus-currency.mjs fails the build
 * on any such course that is not listed here, and on any entry that is no
 * longer needed. Remove an entry when its course (or deck) is updated; add one
 * only with a decision-log note.
 */
export interface Exemption { code: string; qualificationSlug: string; reason: string }

/** Course records (topics, assessments) still marked current on an ended edition. */
export const COURSE_EXEMPTIONS: readonly Exemption[] = [
  { code: '7115', qualificationSlug: 'o-level', reason: 'Replaced by 7081 Business from 2027; not yet rebuilt.' },
  { code: '9618', qualificationSlug: 'a-level', reason: '2027-2029 syllabus not yet applied.' },
  { code: '9093', qualificationSlug: 'a-level', reason: '2027-2028 syllabus not yet applied.' },
  { code: '1123', qualificationSlug: 'o-level', reason: '2027-2028 syllabus not yet applied.' },
  { code: '0475', qualificationSlug: 'igcse', reason: '2027 syllabus (new set texts) not yet applied.' },
  { code: '9695', qualificationSlug: 'a-level', reason: '2027-2028 syllabus not yet applied.' },
  { code: '9699', qualificationSlug: 'a-level', reason: '2027-2028 syllabus not yet applied.' },
  { code: '0460', qualificationSlug: 'igcse', reason: '2027-2029 syllabus changes papers and topics; not yet rebuilt.' },
  { code: '2217', qualificationSlug: 'o-level', reason: '2027-2029 syllabus changes papers and topics; not yet rebuilt.' },
  { code: '9696', qualificationSlug: 'a-level', reason: '2027-2029 syllabus changes papers and topics; not yet rebuilt.' },
  { code: '0470', qualificationSlug: 'igcse', reason: '2027-2028 syllabus not yet applied.' },
  { code: '2147', qualificationSlug: 'o-level', reason: '2027-2028 syllabus not yet applied.' },
  { code: '0448', qualificationSlug: 'igcse', reason: '2027 syllabus not yet applied.' },
  { code: '2059', qualificationSlug: 'o-level', reason: '2027 syllabus not yet applied.' },
];

/** Flashcard decks that still follow an ended edition although their course has moved on. */
export const DECK_EXEMPTIONS: readonly Exemption[] = [
  { code: '0455', qualificationSlug: 'igcse', reason: 'Cards follow the 2026 numbering and include removed content; not yet re-filed.' },
  { code: '2281', qualificationSlug: 'o-level', reason: 'Cards follow the 2026 numbering and include removed content; not yet re-filed.' },
];
