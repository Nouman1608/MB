import { C, svg, tx, pill, panel, rect } from './_o-level-cs-2210-helpers.mjs';

export const slug = 'cambridge-o-level-computer-science-2210-robotics';
export const figures = [];

{
  let b = '';
  b += rect(30, 105, 840, 395, { fill: '#ffffff', edge: C.tealDark, rx: 16, sw: 3.5 });
  b += tx(55, 142, 'ROBOT', { size: 24, weight: 700, fill: C.tealDark });
  b += tx(845, 142, 'all three characteristics are needed', { size: 16, anchor: 'end', fill: C.muted });
  b += pill(55, 165, 230, 160, ['1  Mechanical structure', 'or framework', 'a physical body that', 'holds the parts and', 'lets it move'], { fill: C.cream, edge: C.olive, size: 16 });
  b += rect(300, 165, 340, 160, { fill: C.tealLight, edge: C.tealDark, rx: 14 });
  b += tx(470, 196, '2  Electrical components', { size: 18, weight: 700, anchor: 'middle' });
  b += pill(312, 215, 100, 90, ['Sensors'], { fill: '#ffffff', edge: C.ink, size: 15 });
  b += pill(420, 215, 100, 90, ['Micro-', 'processors'], { fill: '#ffffff', edge: C.ink, size: 15 });
  b += pill(528, 215, 100, 90, ['Actuators'], { fill: '#ffffff', edge: C.ink, size: 15 });
  b += pill(655, 165, 190, 160, ['3  Programmable', 'a program controls', 'it and can be', 'changed'], { fill: '#f3d9c8', edge: C.rust, size: 16 });
  b += panel(55, 350, 790, 130, '#ffffff', C.panelEdge);
  b += tx(75, 385, 'Automated system: sensors, microprocessor and actuators, controlled by a program.', { size: 17 });
  b += tx(75, 415, 'Every robot contains the parts of an automated system.', { size: 17, weight: 700 });
  b += tx(75, 445, 'Not every automated system is a robot: a robot also has a mechanical structure (a body).', { size: 17 });
  figures.push({
    name: '01-robot-characteristics',
    svg: svg(900, 525, 'What makes a machine a robot', b),
    alt: 'A robot has three characteristics: a mechanical structure or framework, electrical components (sensors, microprocessors and actuators) and being programmable. Every robot contains the parts of an automated system, but not every automated system is a robot because a robot also has a mechanical structure.',
    caption: 'A robot needs a mechanical structure, electrical components and a program that can be changed.',
    after: '## Part 2: the characteristics of a robot',
  });
}
