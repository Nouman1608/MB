#!/usr/bin/env node
/**
 * D-569 -- a course marked current must not have a final exam year before the
 * next exam year. The next exam year is this calendar year until the November
 * series is over, and the following year from 1 December.
 * SYLLABUS_CURRENCY_DATE=YYYY-MM-DD tests another date.
 */
import { SYLLABUS_VERSIONS, versionForSeries } from '../src/data/academic/syllabus-topics.ts';
import { ASSESSMENTS } from '../src/data/academic/assessments.ts';
import { FLASHCARD_DECKS } from '../src/data/flashcards/index.ts';
import { COURSE_EXEMPTIONS, DECK_EXEMPTIONS } from '../src/data/academic/syllabus-currency-exemptions.ts';

const today = process.env.SYLLABUS_CURRENCY_DATE ? new Date(process.env.SYLLABUS_CURRENCY_DATE) : new Date();
const nextExamYear = today.getUTCFullYear() + (today.getUTCMonth() === 11 ? 1 : 0);
/** 'ongoing', 'current' and absent mean no announced final year. */
const year = (v) => (/^\d{4}/.test(String(v ?? '')) ? Number(String(v).slice(0, 4)) : Infinity);
const key = (code, qualification) => `${code} (${qualification})`;

const problems = [];
const lastYear = new Set();
const ended = new Set();
const check = (code, qualification, final, where) => {
  if (year(final) === nextExamYear) lastYear.add(key(code, qualification));
  if (year(final) >= nextExamYear) return;
  ended.add(key(code, qualification));
  if (!COURSE_EXEMPTIONS.some((e) => e.code === code && e.qualificationSlug === qualification)) {
    problems.push(`${key(code, qualification)}: ${where} is marked current but its final exam year is ${final}, before ${nextExamYear}`);
  }
};
for (const v of SYLLABUS_VERSIONS) if (v.status === 'current') check(v.syllabusCode, v.qualificationSlug, v.effectiveTo, 'syllabus-topics.ts');
for (const a of ASSESSMENTS) if (a.specStatus === 'current') check(a.code, a.qualificationSlug, a.finalAssessment, 'assessments.ts');

const endedDecks = new Set();
for (const d of FLASHCARD_DECKS) {
  const v = versionForSeries(d.boardSlug, d.qualificationSlug, d.subjectSlug, d.syllabusSeries);
  // A deck on the current record of an exempt course is covered by the course entry.
  if (!v || v.status === 'current' || year(v.effectiveTo) >= nextExamYear) continue;
  endedDecks.add(key(d.syllabusCode, d.qualificationSlug));
  if (!DECK_EXEMPTIONS.some((e) => e.code === d.syllabusCode && e.qualificationSlug === d.qualificationSlug)) {
    problems.push(`${key(d.syllabusCode, d.qualificationSlug)}: the flashcard deck follows '${d.syllabusSeries}', which ended before ${nextExamYear}`);
  }
}
for (const [list, found, name] of [[COURSE_EXEMPTIONS, ended, 'COURSE_EXEMPTIONS'], [DECK_EXEMPTIONS, endedDecks, 'DECK_EXEMPTIONS']]) {
  for (const e of list) {
    if (!found.has(key(e.code, e.qualificationSlug))) problems.push(`${key(e.code, e.qualificationSlug)}: listed in ${name} but no longer needs it; remove the entry`);
  }
}

if (lastYear.size) console.log(`Note: ${lastYear.size} course(s) have their final exam year in ${nextExamYear}; this check fails for them from 1 December ${nextExamYear} unless updated: ${[...lastYear].join(', ')}`);
if (problems.length) {
  console.error(`\nSyllabus currency validation FAILED (next exam year ${nextExamYear}):\n`);
  for (const p of problems) console.error(`  - ${p}`);
  console.error('\nUpdate the course, or list it in src/data/academic/syllabus-currency-exemptions.ts with a decision-log note.');
  process.exit(1);
}
console.log(`PASS: syllabus currency (next exam year ${nextExamYear}); ${COURSE_EXEMPTIONS.length} course(s) and ${DECK_EXEMPTIONS.length} deck(s) still exempt.`);
