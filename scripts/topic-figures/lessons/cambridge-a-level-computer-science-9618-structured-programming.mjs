// BYVAL passes a copy; BYREF shares the caller's location (revision notes, "BYVAL and BYREF").
import { C, svg, t, panel } from '../style.mjs';
import { W, cell, arr, ctext } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-structured-programming';

let body = '';
// BYVAL
body += panel(30, 112, 410, 470, C.tealLight, C.tealDark);
body += ctext(235, 150, 'BYVAL', { size: 26, weight: 700, fill: C.tealDark });
body += ctext(235, 176, 'a copy is passed', { size: 17, fill: C.muted });
body += cell(70, 214, 330, 72, ['Caller\'s variable', '(the argument)'], { size: 18, weight: 700, fill: C.cream, edge: C.olive });
body += arr(235, 290, 235, 346);
body += t(250, 324, 'copy', { size: 17, weight: 700, fill: C.tealDark });
body += cell(70, 350, 330, 72, ['Module\'s parameter', '(a separate copy)'], { size: 18, weight: 700, fill: '#ffffff', edge: C.ink });
body += ctext(235, 468, ['The caller\'s variable cannot be changed', 'by the module.'], { size: 17, weight: 700 });
body += ctext(235, 534, 'Use for inputs to the module.', { size: 17, fill: C.muted });
// BYREF
body += panel(460, 112, 410, 470, '#f6d9cc', C.rust);
body += ctext(665, 150, 'BYREF', { size: 26, weight: 700, fill: C.rust });
body += ctext(665, 176, 'a reference (address) is passed', { size: 17, fill: C.muted });
body += cell(500, 270, 330, 90, ['One memory location'], { size: 20, weight: 700, fill: C.cream, edge: C.olive, sw: 3 });
body += cell(500, 204, 150, 44, 'Argument', { size: 16, weight: 700, fill: '#ffffff', edge: C.ink });
body += cell(680, 204, 150, 44, 'Parameter', { size: 16, weight: 700, fill: '#ffffff', edge: C.ink });
body += arr(575, 250, 575, 266, { w: 3 });
body += arr(755, 250, 755, 266, { w: 3 });
body += ctext(665, 408, 'The parameter and the argument are the', { size: 17, weight: 700 });
body += ctext(665, 432, 'same location, so changes are seen by the caller.', { size: 17, weight: 700 });
body += ctext(665, 498, 'Use when a procedure must return one or more results;', { size: 16, fill: C.muted });
body += ctext(665, 522, 'the argument must be a variable.', { size: 16, fill: C.muted });

export const figures = [{
  name: '01-byval-versus-byref',
  after: '## Passing by value and by reference',
  svg: svg(W, 620, 'Passing by value and by reference', body),
  alt: 'BYVAL: a copy of the caller\'s variable is passed to the module\'s parameter, so the module cannot change the caller\'s variable; use it for inputs to the module. BYREF: a reference is passed, so the argument and the parameter are the same memory location and changes are seen by the caller; use it when a procedure must return one or more results, and the argument must be a variable.',
  caption: 'BYVAL passes a copy; BYREF makes the parameter and the argument the same location.',
}];
