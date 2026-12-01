import { C, svg, t, arrow } from '../style.mjs';
import { box, tc, W } from './_cambridge-igcse-cs-helpers.mjs';

export const slug = 'cambridge-igcse-computer-science-0478-artificial-intelligence';

let b = '';
b += box(40, 230, 200, 110, [['Interface', {}], ['asks the questions,', { size: 15 }], ['shows the result', { size: 15 }]], { fill: C.tealLight, edge: C.tealDark, size: 22 });
b += box(350, 230, 200, 110, [['Inference engine', {}], ['reasons: applies the', { size: 15 }], ['rules to the facts', { size: 15 }]], { fill: C.cream, edge: C.olive, size: 22 });
b += box(660, 140, 200, 100, [['Knowledge base', {}], ['the facts', { size: 15 }]], { fill: '#ffffff', edge: C.tealDark, size: 21 });
b += box(660, 330, 200, 100, [['Rule base', {}], ['IF ... THEN rules', { size: 15 }]], { fill: '#ffffff', edge: C.tealDark, size: 21 });
b += arrow(242, 262, 348, 262, { color: C.tealDark, marker: 'ahT' });
b += arrow(348, 312, 242, 312, { color: C.rust, marker: 'ahR' });
b += tc(295, 250, ['answers'], { size: 15, fill: C.tealDark });
b += tc(295, 340, ['conclusion'], { size: 15, fill: C.rust });
b += arrow(552, 250, 658, 205, { color: C.ink });
b += arrow(552, 320, 658, 365, { color: C.ink });
b += tc(622, 262, ['searches'], { size: 15, fill: C.muted });
b += tc(598, 380, ['applies'], { size: 15, fill: C.muted });
b += t(40, 500, 'The user answers questions through the interface. The inference engine searches the knowledge base', { size: 16, fill: C.muted });
b += t(40, 524, 'and applies the rule base to the answers. The conclusion is shown through the interface.', { size: 16, fill: C.muted });

export const figures = [{
  name: '01-expert-system',
  after: '## Expert systems',
  svg: svg(W, 560, 'How an expert system works', b, 'Four parts: interface, inference engine, knowledge base, rule base'),
  alt: 'Diagram of an expert system. The user gives answers through the interface to the inference engine. The inference engine searches the knowledge base, which holds the facts, and applies the rule base, which holds the IF THEN rules. It sends a conclusion back to the interface, which displays it.',
  caption: 'An expert system: the inference engine applies the rule base to the knowledge base and the user\'s answers, and the interface shows the conclusion.',
}];
