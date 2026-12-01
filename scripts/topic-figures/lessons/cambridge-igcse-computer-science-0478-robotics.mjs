import { C, svg, t, arrow } from '../style.mjs';
import { box, tc, W } from './_cambridge-igcse-cs-helpers.mjs';

export const slug = 'cambridge-igcse-computer-science-0478-robotics';

let b = '';
const items = [
  ['Mechanical structure', ['the body or framework:', 'arm, wheels, rotors, body'], C.tealLight, C.tealDark],
  ['Electrical components', ['sensors, microprocessors,', 'actuators (camera,', 'processor, motors)'], C.cream, C.olive],
  ['Programmable', ['follows instructions that', 'can be written and changed'], '#f6d9cc', C.rust],
];
items.forEach(([h, ls, fill, edge], i) => {
  const x = 30 + i * 290;
  b += box(x, 130, 270, 150, [[h, { size: 21 }], ...ls.map((l) => [l, { size: 16 }])], { fill, edge, lh: 26 });
  b += arrow(x + 135, 282, 380 + i * 70, 338, { w: 3 });
});
b += box(300, 340, 300, 70, [['A robot', { size: 28 }]], { fill: C.mustard, edge: C.ink, head: false });
b += `<rect x="60" y="450" width="780" height="110" rx="14" fill="#ffffff" stroke="${C.panelEdge}" stroke-width="2.5"/>`;
b += tc(450, 490, [['Robot or only an automated system?', { weight: 700, size: 20 }]], {});
b += tc(450, 522, ['A greenhouse controller has the electronics and a program, but no robotic body,'], { size: 17 });
b += tc(450, 546, ['so it is an automated system rather than a robot.'], { size: 17 });

export const figures = [{
  name: '01-three-characteristics',
  after: '## Characteristics of a robot',
  svg: svg(W, 600, 'The three characteristics of a robot', b, 'Mechanical, electrical and programmable'),
  alt: 'Three boxes feed into a robot. Mechanical structure: the body or framework, such as an arm, wheels, rotors or body. Electrical components: sensors, microprocessors and actuators, such as a camera, a processor and motors. Programmable: follows instructions that can be written and changed. A note says a greenhouse controller has the electronics and a program but no robotic body, so it is an automated system rather than a robot.',
  caption: 'A robot has a mechanical structure, electrical components and a program that can be changed.',
}];
