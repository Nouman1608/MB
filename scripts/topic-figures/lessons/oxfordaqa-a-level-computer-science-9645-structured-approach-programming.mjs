// Structure chart for the marks program (revision notes, "Worked reminder").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, cell, ctext, ln, arr } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-structured-approach-programming';
const marks = [62, 48, 75, 91, 55];
const total = marks.reduce((a, b) => a + b, 0), mean = total / marks.length, best = Math.max(...marks);
assert.equal(total, 331); assert.equal(mean, 66.2); assert.equal(best, 91);
const mono = (x, y, s, o = {}) => t(x, y, s, o);
const bx = 560, bw = 150, bh = 56, cy = [140, 290, 440];
let body = '';
body += cell(40, 290 - bh / 2, 130, bh, 'main', { size: 20, weight: 700, fill: C.tealLight, edge: C.tealDark, sw: 3 });
body += ln(170, 290, 250, 290, C.ink, 3) + ln(250, cy[0], 250, cy[2], C.ink, 3);
const kids = [['total_of', 'marks ↓', 'total ↑'], ['mean_of', 'marks ↓', 'mean ↑'], ['highest', 'marks ↓', 'best ↑']];
kids.forEach(([name, d, u], i) => {
  body += ln(250, cy[i], bx, cy[i], C.ink, 3);
  body += cell(bx, cy[i] - bh / 2, bw, bh, name, { size: 20, weight: 700, fill: C.cream, edge: C.olive, sw: 3 });
  body += t(405, cy[i] - 12, `${d}    ${u}`, { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
});
// mean_of calls total_of
body += arr(bx + 45, cy[1] - bh / 2, bx + 45, cy[0] + bh / 2 + 4, { color: C.tealDark, marker: 'ahT' });
body += arr(bx + 105, cy[0] + bh / 2, bx + 105, cy[1] - bh / 2 - 4, { color: C.rust, marker: 'ahR' });
body += t(bx + 125, 214, 'result returned', { size: 16, weight: 700, fill: C.rust });
body += t(bx + 25, 214, 'values passed', { size: 16, weight: 700, fill: C.tealDark, anchor: 'end' });
body += ctext(450, 530, '↓ data passed down to the module (parameter)    ↑ value returned up (return value)', { size: 16, fill: C.muted });
body += ctext(450, 565, `For marks 62, 48, 75, 91, 55: total_of gives ${total}, mean_of gives ${mean}, highest gives ${best}.`, { size: 17, weight: 700, fill: C.tealDark });
export const figures = [{
  name: '01-marks-structure-chart',
  after: '## Structure charts',
  svg: svg(W, 600, 'Structure chart: the marks program', body),
  alt: 'Structure chart. main calls total_of, mean_of and highest. Each is passed marks and returns total, mean and best respectively. mean_of calls total_of, passing it values and receiving the result back. For marks 62, 48, 75, 91, 55 the total is 331, the mean 66.2 and the highest 91.',
  caption: 'Structure chart for the marks program: main passes marks down to total_of, mean_of and highest, and mean_of calls total_of, passing values and receiving the result.',
}];
