import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normaliseCode, codeMatches } from '../syllabus-codes.ts';
import { isValidCourse } from '../../../scripts/course-context.ts';

test('codes normalise the way boards print them', () => {
  assert.equal(normaliseCode('WBS11/01'), 'WBS11');
  assert.equal(normaliseCode(' 0620 '), '0620');
  assert.equal(normaliseCode('DP Computer Science (2027)'), 'DP COMPUTER SCIENCE');
  assert.equal(normaliseCode('9618/31'), '9618');
});

test('a resource code matches only its own course codes', () => {
  const chem = new Set(['0620']);
  assert.ok(codeMatches('0620', chem));
  assert.ok(!codeMatches('5070', chem));
  const urdu = new Set(['3247', '3248']);
  assert.ok(codeMatches('3247', urdu) && codeMatches('3248', urdu));
  assert.ok(!codeMatches('3247', new Set(['3248'])), 'O Level Urdu First and Second Language stay apart');
});

test('Pearson IAL unit codes belong to the qualification with the same subject letters', () => {
  const business = new Set(['YBS11', 'XBS11']);
  assert.ok(codeMatches('WBS11/01', business));
  assert.ok(codeMatches('WBS12/01', business));
  assert.ok(!codeMatches('WEC11/01', business), 'an Economics unit is not Business');
  assert.ok(!codeMatches('WBS11/01', new Set(['9609'])), 'and never a Cambridge code');
});

test('stored course values are validated before use', () => {
  const ok = { id: 'cambridge/igcse/chemistry', label: 'Cambridge IGCSE Chemistry (0620)', hub: '/boards/cambridge/igcse/chemistry/', code: '0620' };
  assert.ok(isValidCourse(ok));
  assert.ok(!isValidCourse({ ...ok, hub: '/boards/aqa/gcse/chemistry/' }), 'hub must match the id');
  assert.ok(!isValidCourse({ ...ok, id: '../../etc' }));
  assert.ok(!isValidCourse({ ...ok, label: '' }));
  assert.ok(!isValidCourse(null));
  assert.ok(!isValidCourse('cambridge/igcse/chemistry'));
});

// December 2026 -- /syllabus/<CODE>/ pages (syllabus-code-pages.ts).
const codePages = await import('../syllabus-code-pages.ts');

test('a code page exists only for a course with a syllabus record, once per course', () => {
  const pages = codePages.syllabusCodePages();
  assert.ok(pages.length > 100, `expected over 100 code pages, got ${pages.length}`);
  const courses = pages.map((p) => `${p.combination.boardSlug}/${p.combination.qualificationSlug}/${p.combination.subjectSlug}`);
  assert.equal(new Set(courses).size, courses.length, 'one code page per course');
  for (const p of pages) {
    assert.equal(p.path, `/syllabus/${p.code}/`);
    assert.equal(p.code, p.code.toUpperCase());
    assert.ok(codePages.recordCodes(p.syllabus).includes(p.code), `${p.code}: the Syllabus record names the code`);
  }
  const codes = new Set(codePages.syllabusCodePageCodes());
  assert.ok(codes.has('9701') && codes.has('9708') && codes.has('0620'));
  // IGCSE Business: the current topic record is 0264, so 0264 has the page and the outgoing 0450 keeps its redirect.
  assert.ok(codes.has('0264') && !codes.has('0450'));
  assert.ok(codes.has('7137') && !codes.has('7131'), 'the withdrawn AQA AS Business 7131 has no page');
});

test('code page titles and the ended-edition rule', () => {
  const pages = codePages.syllabusCodePages();
  const at = (code) => pages.find((p) => p.code === code);
  const before = new Date('2026-06-01T00:00:00Z');
  const december = new Date('2026-12-16T00:00:00Z');
  const chem = at('9701');
  const e = codePages.editionInfo(chem, december);
  assert.equal(e.ended, false);
  assert.match(codePages.syllabusCodeTitle(chem, e), /^9701 Syllabus 2025–2027: /);
  // A course listed in COURSE_EXEMPTIONS is reported as ended, and its title names no edition years.
  const cs = at('9618');
  assert.equal(codePages.editionInfo(cs, december).ended, true);
  assert.doesNotMatch(codePages.syllabusCodeTitle(cs, codePages.editionInfo(cs, december)), /20\d\d/);
  // An edition ending in 2026 is current until December 2026 (D-569 rule).
  const ending2026 = pages.find((p) => codePages.editionInfo(p, before).lastExamYear === 2026);
  if (ending2026) assert.equal(codePages.editionInfo(ending2026, december).ended, true);
  assert.equal(codePages.documentWord('aqa'), 'Specification');
  assert.equal(codePages.documentWord('cambridge'), 'Syllabus');
});
