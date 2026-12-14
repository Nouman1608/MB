import { test } from 'node:test';
import assert from 'node:assert/strict';
import { apSearchTitle, SEARCH_TITLE_MAX } from '../search-title.ts';

test('a hand-written seoTitle wins, with AP added', () => {
  assert.equal(apSearchTitle('Anything: Study Guide (Biology 1.1)', 'Water and Hydrogen Bonding'), 'AP Water and Hydrogen Bonding');
});

test('a seoTitle that leads with the topic number and names the AP course is kept as written (D-568)', () => {
  const t = '4.4 Introduction to Related Rates: AP Calculus AB Guide';
  assert.equal(apSearchTitle('Introduction to Related Rates: Study Guide (Calculus AB 4.4)', t), t);
  assert.equal(apSearchTitle('Anything', '4.4 Introduction to Related Rates'), 'AP 4.4 Introduction to Related Rates');
});

test('the fullest course-first form is used when it fits in 60 characters', () => {
  assert.equal(apSearchTitle('Moles and Molar Mass: Study Guide (Chemistry 1.1)'), 'AP Chemistry 1.1: Moles and Molar Mass Study Guide');
});

test('the short type is used when the full type does not fit', () => {
  const t = apSearchTitle('Hydrogen Bonding in Water Molecules: Study Guide (Biology 1.1)');
  assert.equal(t, 'AP Biology 1.1: Hydrogen Bonding in Water Molecules Guide');
  assert.ok(t.length <= SEARCH_TITLE_MAX);
});

test('over-length titles stay course-first instead of falling back to topic-first (29 Nov 2026)', () => {
  assert.equal(
    apSearchTitle('Environmental Impacts on Enzyme Function: Study Guide (Biology 3.2)'),
    'AP Biology 3.2: Environmental Impacts on Enzyme Function Guide',
  );
  assert.equal(
    apSearchTitle('Introduction to Optimization Problems: Study Guide (Calculus AB 5.10)'),
    'AP Calculus AB 5.10: Introduction to Optimization Problems Guide',
  );
  assert.equal(
    apSearchTitle('Frequency and Period of SHM: Study Guide (Physics C: Mechanics 7.2)'),
    'AP Physics C: Mechanics 7.2: Frequency and Period of SHM Guide',
  );
});

test('a title outside the pattern keeps its words, with AP added', () => {
  assert.equal(apSearchTitle('Course Overview'), 'AP Course Overview');
});
