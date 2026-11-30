import { test } from 'node:test';
import assert from 'node:assert/strict';
import { shortTitle, courseNeutralTitle } from '../short-title.ts';

const chem = { board: 'Cambridge', qualification: 'IGCSE', subject: 'Chemistry', code: '0620' };

test('drops a course prefix and a type suffix', () => {
  assert.equal(shortTitle('Cambridge IGCSE Chemistry 0620: Elements, compounds and mixtures; atomic structure and the Periodic Table; isotopes -- Study Guide', chem),
    'Elements, compounds and mixtures; atomic structure and the Periodic Table; isotopes');
  assert.equal(shortTitle('Atomic Structure: Practice Questions', chem), 'Atomic Structure');
  assert.equal(shortTitle('Ionic, Covalent and Metallic Bonding: Revision Notes', chem), 'Ionic, Covalent and Metallic Bonding');
  assert.equal(shortTitle('OxfordAQA IGCSE Chemistry: Atomic Structure and the Periodic Table — Practice Questions', { board: 'OxfordAQA', qualification: 'IGCSE', subject: 'Chemistry', code: '9202' }),
    'Atomic Structure and the Periodic Table');
  assert.equal(shortTitle('A Level Chemistry: Colour, Stereoisomerism and Kstab — Revision Notes', { board: 'Cambridge', qualification: 'A Level', subject: 'Chemistry', code: '9701' }),
    'Colour, Stereoisomerism and Kstab');
});

test('keeps titles whose prefix is content, not the course', () => {
  assert.equal(shortTitle('Moles: calculations with gases', chem), 'Moles: calculations with gases');
  assert.equal(shortTitle('Atomic Structure', chem), 'Atomic Structure');
});

test('never returns an empty or near-empty title', () => {
  assert.equal(shortTitle('Practice Questions', chem), 'Practice Questions');
  assert.equal(shortTitle('Cambridge IGCSE Chemistry: Study Guide', chem), 'Study Guide');
});

test('a type-only remainder keeps the prefix that names the resource', () => {
  assert.equal(shortTitle('Chemistry of the Environment: Revision Notes', chem), 'Chemistry of the Environment');
  assert.equal(shortTitle('How DP Biology Is Assessed: Revision Notes', { board: 'IB', qualification: 'IB Diploma Programme', subject: 'Biology' }), 'How DP Biology Is Assessed');
  assert.equal(shortTitle('Commerce and Production (O Level 7100): Revision Notes', { board: 'Cambridge', qualification: 'O Level', subject: 'Commerce', code: '7100' }), 'Commerce and Production (O Level 7100)');
});

// Course-label fix (29 Nov 2026): shared pages read under the course they are listed on.
const olChem = { board: 'Cambridge', qualification: 'O Level', qualificationSlug: 'o-level', subject: 'Chemistry', code: '5070' };
const igChem = { ...chem, qualificationSlug: 'igcse' };
test('courseNeutralTitle drops a sibling course prefix and code, keeps the home title', () => {
  const t = 'IGCSE Chemistry: Formulae, Equations and the Mole — Practice Questions';
  assert.equal(courseNeutralTitle(t, olChem, ['0620', '5070']), 'Formulae, Equations and the Mole — Practice Questions');
  assert.equal(courseNeutralTitle(t, igChem, ['0620', '5070']), t);
  const acc = 'IGCSE Accounting: The Fundamentals of Accounting (Cambridge 0452)';
  assert.equal(courseNeutralTitle(acc, { board: 'Cambridge', qualification: 'O Level', qualificationSlug: 'o-level', subject: 'Accounting', code: '7707' }, ['0452', '7707']), 'The Fundamentals of Accounting');
  const econ = 'AQA A-level Economics: Costs of production and economies and diseconomies of scale (7136) -- Revision Notes';
  const asEcon = { board: 'AQA', qualification: 'AS Level', qualificationSlug: 'as-level', subject: 'Economics', code: '7135' };
  assert.equal(courseNeutralTitle(econ, asEcon, ['7136', '7135']), 'Costs of production and economies and diseconomies of scale -- Revision Notes');
  assert.equal(courseNeutralTitle(econ, { ...asEcon, qualification: 'A Level', qualificationSlug: 'a-level', code: '7136' }, ['7136', '7135']), econ);
});

test('courseNeutralTitle leaves titles that name both courses, an AS stage, or a unit code', () => {
  const both = 'Overseas Empires in the Nineteenth Century (Cambridge 0470 and 2147)';
  assert.equal(courseNeutralTitle(both, { board: 'Cambridge', qualification: 'O Level', qualificationSlug: 'o-level', subject: 'History', code: '2147' }, ['0470', '2147']), both);
  const stage = 'AS Chemistry: Atomic Structure — Revision Notes';
  assert.equal(courseNeutralTitle(stage, { board: 'Cambridge', qualification: 'A Level', qualificationSlug: 'a-level', subject: 'Chemistry', code: '9701' }, ['9701']), stage);
  const unit = 'Edexcel International A Level Business: Marketing and People (WBS11)';
  assert.equal(courseNeutralTitle(unit, { board: 'Pearson Edexcel', qualification: 'A Level', qualificationSlug: 'a-level', subject: 'Business', code: 'YBS11' }, ['WBS11/01']), unit);
});

test('D-554: a course name ending at " -- " keeps the heading after it', () => {
  const ess = { board: 'IB', qualification: 'DP', subject: 'Environmental Systems and Societies' };
  assert.equal(shortTitle('IB DP Environmental Systems and Societies -- HL lenses: environmental law, economics and ethics Study Guide', ess), 'HL lenses: environmental law, economics and ethics');
  const langB = { board: 'IB', qualification: 'DP', subject: 'Language B' };
  assert.equal(shortTitle('IB Diploma Programme Language B -- Paper 1: productive skills and text types Study Guide', langB), 'Paper 1: productive skills and text types');
});

test('D-554: a real "... in Practice" ending is not a resource-type suffix', () => {
  const myp = { board: 'IB', qualification: 'MYP', subject: 'Mathematics' };
  assert.equal(shortTitle('IB MYP Mathematics: The Four Assessment Criteria in Practice', myp), 'The Four Assessment Criteria in Practice');
  assert.equal(shortTitle('IB MYP Mathematics: Criterion A -- Practice', myp), 'Criterion A');
});
