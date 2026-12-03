// Abstraction: the school bus app example from the revision notes.
import { C, svg, t, panel } from '../style.mjs';
import { W, cell, ctext } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-computational-thinking-skills';

const keep = ['Stop names', 'Stop order', 'Timetable times'];
const drop = ["Driver's name", 'Bus colour', 'Exact road layout'];
let body = '';
body += panel(30, 112, 840, 70, C.cream, C.olive);
body += ctext(W / 2, 140, 'Purpose: a school bus app that shows arrival times', { size: 21, weight: 700 });
body += ctext(W / 2, 168, 'What is essential depends on the purpose of the program', { size: 17, fill: C.muted });
body += panel(30, 206, 400, 330, C.tealLight, C.tealDark);
body += ctext(230, 248, 'Needed: keep in the model', { size: 21, weight: 700, fill: C.tealDark });
keep.forEach((s, i) => { body += cell(70, 276 + i * 82, 320, 60, s, { size: 20, weight: 700, fill: '#ffffff', edge: C.tealDark }); });
body += panel(470, 206, 400, 330, '#f6d9cc', C.rust);
body += ctext(670, 248, 'Not needed: leave out', { size: 21, weight: 700, fill: C.rust });
drop.forEach((s, i) => { body += cell(510, 276 + i * 82, 320, 60, s, { size: 20, weight: 700, fill: '#ffffff', edge: C.rust, dash: '8 5' }); });

export const figures = [{
  name: '01-abstraction-bus-app',
  after: '## Worked example 1: producing an abstract model',
  svg: svg(W, 570, 'Abstraction: keep only what is essential', body),
  alt: 'For a school bus app that shows arrival times, the abstract model keeps stop names, stop order and timetable times. It leaves out the driver\'s name, the bus colour and the exact road layout.',
  caption: 'An abstract model of a school bus app keeps stop names, order and times, and leaves out the driver, bus colour and road layout.',
}];
