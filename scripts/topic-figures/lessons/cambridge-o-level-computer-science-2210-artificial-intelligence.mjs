import { C, svg, panel, tx, pill, rect, dline, textPanel, elbow } from './_o-level-cs-2210-helpers.mjs';

export const slug = 'cambridge-o-level-computer-science-2210-artificial-intelligence';
export const figures = [];

{
  let b = '';
  b += pill(30, 215, 130, 80, ['User'], { fill: C.cream, edge: C.olive, size: 20 });
  b += pill(215, 205, 160, 100, ['Interface', 'input and output'], { fill: C.tealLight, edge: C.tealDark, size: 19 });
  b += pill(440, 205, 170, 100, ['Inference', 'engine'], { fill: C.teal, edge: C.tealDark, size: 20 });
  b += pill(670, 120, 200, 100, ['Knowledge base', 'facts about', 'the subject'], { fill: '#ffffff', edge: C.ink, size: 17 });
  b += pill(670, 290, 200, 100, ['Rule base', 'IF ... THEN ...', 'rules'], { fill: '#ffffff', edge: C.ink, size: 17 });
  b += dline(160, 245, 213, 245);
  b += dline(375, 245, 438, 245);
  b += elbow([[525, 305], [525, 350], [95, 350], [95, 297]], { color: C.rust, marker: 'ahR' });
  b += dline(610, 235, 668, 190, { both: true });
  b += dline(610, 275, 668, 320, { both: true });
  b += tx(188, 235, '1', { size: 20, weight: 700, anchor: 'middle', fill: C.rust });
  b += tx(640, 160, '2', { size: 20, weight: 700, anchor: 'middle', fill: C.rust });
  b += tx(640, 345, '3', { size: 20, weight: 700, anchor: 'middle', fill: C.rust });
  b += tx(310, 385, '4', { size: 20, weight: 700, anchor: 'middle', fill: C.rust });
  const p = textPanel(30, 420, 840, [
    '1  The user answers questions at the interface.',
    '2  The inference engine searches the knowledge base.',
    '3  It applies the rules from the rule base.',
    '4  The conclusion (and often a probability) is displayed.',
  ], { gap: 2 });
  figures.push({
    name: '01-expert-system-components',
    svg: svg(900, 420 + p.height + 30, 'How an expert system works', b + p.svg),
    alt: 'Diagram of an expert system. The user answers questions at the interface, which passes them to the inference engine. The inference engine searches the knowledge base of facts and applies the rule base of IF-THEN rules, then the conclusion goes back through the interface to the user.',
    caption: 'An expert system has four parts: interface, inference engine, knowledge base and rule base.',
    after: '## Part 3: expert systems',
  });
}
