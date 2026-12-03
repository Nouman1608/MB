// WHILE (test before) against REPEAT ... UNTIL (test after), from the revision notes' loop table.
import assert from 'node:assert/strict';
import { C, svg, t, panel, path } from '../style.mjs';
import { W, cell, arr, ln, ctext } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-constructs';

// FOR I <- 3 TO 19 STEP 4
const forVals = [];
for (let i = 3; i <= 19; i += 4) forVals.push(i);
assert.deepEqual(forVals, [3, 7, 11, 15, 19]);

const diamond = (cx, cy, w, h, text) =>
  path(`M${cx} ${cy - h / 2} L${cx + w / 2} ${cy} L${cx} ${cy + h / 2} L${cx - w / 2} ${cy} Z`, { fill: '#f6d9cc', stroke: C.ink }) +
  t(cx, cy + 6, text, { size: 17, weight: 700, anchor: 'middle' });

let body = '';
// WHILE panel
body += panel(30, 112, 410, 360);
body += ctext(235, 148, 'WHILE: test before each pass', { size: 19, weight: 700, fill: C.tealDark });
body += arr(235, 164, 235, 196);
body += diamond(235, 240, 190, 90, 'condition?');
body += arr(235, 285, 235, 328);
body += t(246, 312, 'TRUE', { size: 16, weight: 700, fill: C.tealDark });
body += cell(145, 330, 180, 56, 'statements', { size: 18, weight: 700, fill: C.teal, edge: C.tealDark });
body += ln(145, 358, 90, 358) + ln(90, 358, 90, 240) + arr(90, 240, 138, 240);
body += arr(330, 240, 406, 240);
body += t(368, 226, 'FALSE', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' });
body += t(368, 266, 'exit', { size: 16, fill: C.muted, anchor: 'middle' });
body += ctext(235, 440, 'Fewest passes: 0', { size: 18, weight: 700 });
// REPEAT panel
body += panel(460, 112, 410, 360);
body += ctext(665, 148, 'REPEAT ... UNTIL: test after each pass', { size: 19, weight: 700, fill: C.tealDark });
body += arr(665, 164, 665, 196);
body += cell(575, 198, 180, 56, 'statements', { size: 18, weight: 700, fill: C.teal, edge: C.tealDark });
body += arr(665, 256, 665, 292);
body += diamond(665, 337, 190, 90, 'condition?');
body += ln(570, 337, 510, 337) + ln(510, 337, 510, 226) + arr(510, 226, 568, 226);
body += t(542, 322, 'FALSE', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' });
body += arr(760, 337, 836, 337);
body += t(798, 323, 'TRUE', { size: 16, weight: 700, fill: C.tealDark, anchor: 'middle' });
body += t(798, 363, 'exit', { size: 16, fill: C.muted, anchor: 'middle' });
body += ctext(665, 440, 'Fewest passes: 1', { size: 18, weight: 700 });
// FOR strip
body += panel(30, 490, 840, 110);
body += ctext(W / 2, 524, 'FOR I ← 3 TO 19 STEP 4 gives these values of I', { size: 18, weight: 700 });
forVals.forEach((v, i) => { body += cell(W / 2 - 5 * 56 + i * 112 + 6, 538, 100, 44, String(v), { size: 20, weight: 700, fill: C.cream, edge: C.olive }); });

export const figures = [{
  name: '01-while-versus-repeat',
  after: '### Post-condition',
  svg: svg(W, 630, 'Where each loop tests its condition', body),
  alt: 'Two flowcharts. In a WHILE loop the condition is tested before the statements: TRUE runs the statements and returns to the test, FALSE exits, so the fewest passes is 0. In a REPEAT UNTIL loop the statements run first and the condition is tested after: FALSE returns to the statements, TRUE exits, so the fewest passes is 1. A strip shows FOR I from 3 to 19 step 4 giving 3, 7, 11, 15 and 19.',
  caption: 'WHILE tests before each pass (0 passes possible); REPEAT ... UNTIL tests after (at least 1 pass).',
}];
