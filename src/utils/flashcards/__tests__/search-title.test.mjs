// node --experimental-strip-types --test src/utils/flashcards/__tests__/search-title.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { flashcardSearchTitle, flashcardDeckTitle, boardQualificationPhrase, SEARCH_TITLE_MAX } from '../search-title.ts';

const base = { stageLabel: '', subject: 'Chemistry', code: '0620', codeWord: '0620', board: 'Cambridge', boardQualification: 'Cambridge IGCSE' };

test('topic title names the board and code when it fits', () => {
  assert.equal(flashcardSearchTitle({ ...base, topicName: 'Acids' }), 'Acids Flashcards — Cambridge IGCSE Chemistry 0620');
  assert.equal(flashcardSearchTitle({ ...base, topicName: 'Electrochemistry' }), 'Electrochemistry Flashcards — Cambridge IGCSE Chemistry 0620');
  assert.equal(flashcardSearchTitle({ ...base, topicName: 'Chemical energetics' }), 'Chemical energetics Flashcards — Cambridge Chemistry 0620');
  assert.equal(flashcardSearchTitle({ ...base, topicName: 'Stoichiometry and the mole' }), 'Stoichiometry and the mole Flashcards — Cambridge 0620');
});

test('topic titles stay within 60 characters unless the topic name alone is too long', () => {
  for (const topicName of ['Acids', 'Experimental techniques', 'Organic chemistry', 'Chemistry of the environment']) {
    const t = flashcardSearchTitle({ ...base, topicName });
    assert.ok(t.length <= SEARCH_TITLE_MAX, t);
    assert.match(t, /0620$/);
  }
});

test('a long official topic name is kept in full, with the board before the code', () => {
  const topicName = 'Organisms respond to changes in their internal and external environments';
  assert.equal(flashcardSearchTitle({ ...base, subject: 'Biology', code: '7402', codeWord: '7402', board: 'AQA', boardQualification: 'AQA A Level', topicName }), `${topicName} Flashcards — AQA 7402`);
});

test('without board parts the D-482 titles are unchanged', () => {
  assert.equal(flashcardSearchTitle({ topicName: 'Acids', stageLabel: '', subject: 'Chemistry', code: '0620', codeWord: '0620' }), 'Acids Flashcards — Chemistry 0620');
});

test('a course with no code uses the board and qualification', () => {
  assert.equal(
    flashcardSearchTitle({ topicName: 'Market failure', stageLabel: '', subject: 'Economics', code: '', codeWord: 'IB Diploma Programme Economics', board: 'International Baccalaureate', boardQualification: 'IB Diploma Programme' }),
    'Market failure Flashcards — IB Diploma Programme Economics',
  );
});

test('deck titles name the board and code', () => {
  assert.equal(flashcardDeckTitle({ boardQualification: 'Cambridge IGCSE', board: 'Cambridge', qualification: 'IGCSE', subject: 'Chemistry', code: '0620' }), 'Cambridge IGCSE Chemistry 0620 Flashcards');
  assert.equal(boardQualificationPhrase('International Baccalaureate', 'IB Diploma Programme'), 'IB Diploma Programme');
  assert.equal(boardQualificationPhrase('Pearson Edexcel', 'International GCSE'), 'Pearson Edexcel International GCSE');
});
