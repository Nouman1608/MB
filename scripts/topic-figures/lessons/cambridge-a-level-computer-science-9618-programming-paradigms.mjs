// Matching a paradigm to a task (revision notes, "Matching a paradigm to a task").
import { C, svg, t, panel } from '../style.mjs';
import { W, cell, arr } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-programming-paradigms';

const rows = [
  ['Controlling a device register', 'bit by bit', 'Low-level', ['Direct access to memory', 'addresses and registers']],
  ['A short calculation script', '', 'Imperative', ['Clear step-by-step method']],
  ['A large system with many kinds', 'of related item', 'Object-oriented', ['Encapsulation, inheritance', 'and reuse']],
  ['Answering questions from a set', 'of known relationships', 'Declarative', ['Facts and rules queried', 'with goals']],
];
let body = '';
body += t(185, 148, 'Task', { size: 18, weight: 700, fill: C.muted, anchor: 'middle' });
body += t(460, 148, 'Suitable paradigm', { size: 18, weight: 700, fill: C.muted, anchor: 'middle' });
body += t(730, 148, 'Reason', { size: 18, weight: 700, fill: C.muted, anchor: 'middle' });
rows.forEach(([a, b, p, why], i) => {
  const y = 164 + i * 108;
  body += cell(40, y, 290, 86, b ? [a, b] : [a], { size: 18, fill: '#ffffff', edge: C.ink });
  body += arr(334, y + 43, 356, y + 43);
  body += cell(360, y, 200, 86, p, { size: 21, weight: 700, fill: C.cream, edge: C.olive, sw: 3 });
  body += arr(564, y + 43, 586, y + 43);
  body += cell(590, y, 280, 86, why, { size: 16, fill: C.tealLight, edge: C.tealDark });
});

export const figures = [{
  name: '01-matching-paradigm-to-task',
  after: '## What a paradigm is',
  svg: svg(W, 620, 'Matching a paradigm to a task', body),
  alt: 'Four tasks with the suitable paradigm and the reason. Controlling a device register bit by bit: low-level, because it gives direct access to memory addresses and registers. A short calculation script: imperative, a clear step-by-step method. A large system with many kinds of related item: object-oriented, for encapsulation, inheritance and reuse. Answering questions from a set of known relationships: declarative, with facts and rules queried with goals.',
  caption: 'Low-level, imperative, object-oriented and declarative paradigms matched to the tasks they suit.',
}];
