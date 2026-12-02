import { svg } from '../style.mjs';
import { C, W, T, card, tc, arrow, pill } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-analysis';

let b = tc(450, 112, ['Research the current situation (four methods)'], { size: 18, fill: C.muted, weight: 700 });
['Questionnaire', 'Interview', 'Observation', 'Document analysis'].forEach((n, i) => {
  const x = 20 + i * 220;
  b += card(x, 126, 200, '', n, { h: 54, align: 'center', size: 19, fill: C.tealLight, edge: C.tealDark }).svg;
  b += arrow(x + 100, 180, x + 100, 212, { w: 3 });
});
b += card(20, 214, 860, '', 'Record the findings as specifications', { h: 46, align: 'center', size: 19, fill: C.cream, edge: C.olive }).svg;
const specs = [
  ['What', 'User requirements (URS)', 'What the users need: tasks, inputs, outputs, speed, volumes\nReader: users, client, analysts\nPurpose: the agreed target, used later in evaluation'],
  ['With what', 'System specification', 'The hardware and software to run the system\nReader: managers, purchasers, IT staff\nPurpose: tells the organisation what to buy and install'],
  ['How', 'Design specification', 'DFDs, data structures, forms, reports, validation\nReader: developers, testers\nPurpose: the blueprint for building and testing'],
];
specs.forEach(([q, h, body], i) => {
  const x = 20 + i * 300;
  b += arrow(x + 130, 260, x + 130, 290, { w: 3 });
  b += card(x, 308, 260, h, body, { h: 250, size: 16, fill: C.panel, edge: C.tealDark, padTop: 26 }).svg;
  b += pill(x + 80, 292, 100, 32, q, { fill: C.mustard });
});

export const figures = [{
  name: '01-three-specifications',
  after: '## The three specifications',
  svg: svg(W, 590, 'From research to three specifications', b),
  alt: 'Four research methods (questionnaire, interview, observation, document analysis) lead to recording the findings as specifications. Three specifications follow: the user requirements specification says what the users need, the system specification says with what hardware and software, and the design specification says how to build it.',
  caption: 'Analysis researches the situation, then records the findings as three specifications: what, with what and how.',
}];
