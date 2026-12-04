// Car park decomposition tree (notes: "Decomposition: split into tasks").
import { C, svg, t } from '../style.mjs';
import { W, cell, ctext, arr, ln } from '../_oxa-cs-helpers.mjs';
export const slug = 'oxfordaqa-a-level-computer-science-9645-abstraction-decomposition';
let b = '';
b += cell(300, 100, 300, 56, 'Car park system', { size: 22, weight: 700, fill: C.tealLight, edge: C.tealDark, sw: 3 });
const xs = [30, 250, 470, 690], w = 180;
const labs = [['1. Get entry and', 'exit times'], ['2. Work out', 'the stay'], ['3. Work out', 'the fee'], ['4. Display', 'the ticket']];
b += ln(450, 156, 450, 184) + ln(120, 184, 780, 184);
xs.forEach((x, i) => {
  b += ln(x + w / 2, 184, x + w / 2, 212);
  b += cell(x, 212, w, 64, labs[i], { size: 18, weight: 700, fill: i === 2 ? C.cream : '#ffffff', edge: i === 2 ? C.olive : C.tealDark, sw: 3 });
});
// children of 3
const kids = ['3.1 Up to 60 minutes', 'is 2.00 pounds'], k2 = ['3.2 Add 1.50 pounds per', 'further hour or part hour'], k3 = ['3.3 Cap at', '12.00 pounds'];
b += ln(560, 276, 560, 330) + ln(160, 330, 760, 330);
[[40, kids], [330, k2], [620, k3]].forEach(([x, l]) => {
  b += ln(x + 130, 330, x + 130, 352);
  b += cell(x, 352, 260, 64, l, { size: 17, fill: C.cream, edge: C.olive, sw: 2.5 });
});
b += ctext(450, 466, 'Each sub-problem becomes a subroutine that can be tested alone.', { size: 18, fill: C.muted });
b += ctext(450, 500, 'Level 1: tasks 1 to 4.   Level 2: task 3 is split again into 3.1, 3.2 and 3.3.', { size: 16, fill: C.muted });
export const figures = [{
  name: '01-car-park-decomposition',
  after: '## Decomposition',
  svg: svg(W, 536, 'Decomposing a car park system', b),
  alt: 'A tree. The car park system splits into four tasks: get entry and exit times, work out the stay, work out the fee, display the ticket. Working out the fee splits again into 3.1 up to 60 minutes is 2.00 pounds, 3.2 add 1.50 pounds per further hour or part hour, and 3.3 cap at 12.00 pounds.',
  caption: 'Decomposing a car park system into four tasks; the fee task is split again into three sub-problems.',
}];
