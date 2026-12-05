// Age 16 to 60 inclusive: test data and expected results (notes: "Test data worked reminder").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, cell, ctext } from '../_oxa-cs-helpers.mjs';
export const slug = 'oxfordaqa-a-level-computer-science-9645-aspects-software-development';
const ok = (n) => Number.isInteger(n) && n >= 16 && n <= 60;
assert.deepEqual([30, 16, 60, 15, 61, -5].map(ok), [true, true, true, false, false, false]);
let b = ctext(450, 130, 'Age must be 16 to 60 inclusive', { size: 21, weight: 700 });
// bands
b += cell(40, 190, 230, 80, ['Rejected', 'below 16'], { size: 18, weight: 700, fill: C.rust + '33', edge: C.rust, rx: 0 });
b += cell(270, 190, 360, 80, ['Accepted', '16 to 60 inclusive'], { size: 18, weight: 700, fill: C.teal, edge: C.tealDark, rx: 0 });
b += cell(630, 190, 230, 80, ['Rejected', 'above 60'], { size: 18, weight: 700, fill: C.rust + '33', edge: C.rust, rx: 0 });
// use evenly spaced test cards under the bands
const cards = [['15', 'Boundary (below)', 'Rejected'], ['16', 'Boundary', 'Accepted'], ['30', 'Normal', 'Accepted'], ['60', 'Boundary', 'Accepted'], ['61', 'Boundary (above)', 'Rejected']];
const cx = [105, 285, 450, 615, 795];
cards.forEach(([v, k, r], i) => {
  const x = cx[i] - 78;
  b += cell(x, 320, 156, 100, [v, k, r], { size: 16, weight: 400, fill: k === 'Normal' ? '#ffffff' : C.cream, edge: k === 'Normal' ? C.tealDark : C.olive, sw: 2.5 });
});
b += ctext(450, 466, 'Erroneous data (wrong value or wrong type), always rejected:', { size: 17, weight: 700, fill: C.muted });
b += cell(220, 486, 200, 60, ['-5', 'Rejected'], { size: 17, fill: '#ffffff', edge: C.rust, sw: 2.5 });
b += cell(480, 486, 200, 60, ['"abc"', 'Rejected, no crash'], { size: 17, fill: '#ffffff', edge: C.rust, sw: 2.5 });
b += ctext(450, 590, 'Key: yellow card = boundary test, white card = normal test, rust outline = erroneous test.', { size: 16, fill: C.muted });
export const figures = [{
  name: '01-age-test-data',
  after: '## Testing',
  svg: svg(W, 630, 'Test data for an age of 16 to 60', b),
  alt: 'Age must be 16 to 60 inclusive. Normal data: 30 is accepted. Boundary data: 15 is rejected, 16 accepted, 60 accepted, 61 rejected. Erroneous data: minus 5 is rejected and the text abc is rejected with no crash.',
  caption: 'Test data for an age that must be 16 to 60 inclusive: normal, boundary (both sides of each limit) and erroneous values.',
}];
