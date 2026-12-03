// Figure for Cambridge IGCSE Accounting 0452, 7.2 Ethical considerations: the five principles and the scenario method (from the revision notes).
import { Fig, grid, hflow } from '../cambridge-igcse-accounting-helpers.mjs';
import { C } from '../style.mjs';

export const slug = 'cambridge-igcse-accounting-0452-ethical-considerations';

function fig() {
  const f = new Fig('Five principles and a scenario method');
  f.add(grid(20, f.y, [{ w: 270, bold: true }, { w: 590 }], [
    ['Fundamental principle', 'The test to apply'],
    ['Integrity', 'Is it honest?'],
    ['Objectivity', 'Is the judgement free from influence?'],
    ['Professional competence and due care', 'Competence: having the skill. Due care: applying it carefully and on time.'],
    ['Confidentiality', 'Disclose only with proper authority, such as the client\'s permission or a legal requirement. Using information for personal gain is also a breach.'],
    ['Professional behaviour', 'Breaking the law or damaging the profession\'s reputation.'],
  ], { size: 16 }), 22);
  f.add(hflow(20, f.y, 860, [
    { head: '1. Facts', text: 'What is asked, by whom, and why it is a problem.' },
    { head: '2. Principle', text: 'Name the one each fact threatens.' },
    { head: '3. Consequence', text: 'Who is harmed, with figures if given.' },
    { head: '4. Action', text: 'Refuse; explain the correct treatment; ask for help; withdraw.', fill: C.cream, edge: C.olive },
  ], { size: 15 }), 12);
  return f.out(10);
}

export const figures = [
  { name: '01-principles-and-method', after: '## A method for scenario questions', svg: fig(),
    alt: 'Table of the five fundamental principles and the test for each. Integrity: is it honest? Objectivity: is the judgement free from influence? Professional competence and due care: competence is having the skill, due care is applying it carefully and on time. Confidentiality: disclose only with proper authority, such as the client\'s permission or a legal requirement; using information for personal gain is also a breach. Professional behaviour: breaking the law or damaging the profession\'s reputation. Below, a four-step scenario method: facts, principle, consequence, action.',
    caption: 'Name the principle each fact threatens, then follow facts, principle, consequence and action.' },
];
