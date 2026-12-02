// Java (console mode): partial compilation then interpretation by a JVM (revision notes).
import { C, svg, t, panel } from '../style.mjs';
import { W, cell, arr, ctext, ln } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-language-translators';

const cy = 300;
let body = '';
body += cell(40, cy - 40, 150, 80, ['Java', 'source code'], { size: 19, weight: 700, fill: C.cream, edge: C.olive });
body += arr(192, cy, 258, cy);
body += cell(262, cy - 45, 170, 90, ['Java', 'compiler'], { size: 20, weight: 700, fill: C.tealLight, edge: C.tealDark, sw: 3 });
body += arr(434, cy, 500, cy);
body += cell(504, cy - 40, 130, 80, 'Bytecode', { size: 19, weight: 700, fill: C.teal, edge: C.tealDark });
body += t(347, cy - 62, '1  translate', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' });
body += t(569, cy - 62, '2  distribute', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' });
body += ln(634, cy, 690, cy);
body += ln(690, 200, 690, 400);
[200, 300, 400].forEach((y) => { body += arr(690, y, 722, y); });
[200, 300, 400].forEach((y) => { body += cell(726, y - 38, 144, 76, ['JVM interprets', 'the bytecode'], { size: 16, weight: 700, fill: '#ffffff', edge: C.ink }); });
body += t(870, 140, '3  on each user\'s computer', { size: 17, weight: 700, fill: C.tealDark, anchor: 'end' });
body += panel(30, 460, 840, 130, '#ffffff', C.panelEdge);
body += t(54, 496, 'Benefits: one compiled version runs on any platform with a JVM; syntax errors are found before', { size: 16 });
body += t(54, 520, 'distribution; bytecode executes faster than interpreting the source; the source code is not given out.', { size: 16 });
body += t(54, 556, 'Drawbacks: every user needs a JVM; generally slower than native machine code.', { size: 16 });

export const figures = [{
  name: '01-java-partial-compilation',
  after: '## Partially compiled, partially interpreted: Java (console mode)',
  svg: svg(W, 620, 'Java: compiled to bytecode, then interpreted', body),
  alt: 'Java source code is translated by the Java compiler into bytecode. The bytecode is distributed to users, and on each user\'s computer a Java Virtual Machine interprets the bytecode. Benefits: one compiled version runs on any platform with a JVM, syntax errors are found before distribution, bytecode runs faster than interpreting the source, and the source is not given out. Drawbacks: every user needs a JVM and it is generally slower than native machine code.',
  caption: 'Java is compiled to bytecode once; each user\'s JVM then interprets that bytecode.',
}];
