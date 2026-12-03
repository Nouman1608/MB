import { svg } from '../style.mjs';
import { C, W, T, tc, table } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-development-testing';

const X = (v) => 60 + v * (780 / 9);
const AY = 220;
let b = tc(450, 112, ['A field that accepts a whole number from 1 to 8'], { size: 19, weight: 700, fill: C.muted });
b += `<rect x="${X(1)}" y="${AY - 20}" width="${X(8) - X(1)}" height="40" fill="${C.tealLight}" stroke="${C.tealDark}" stroke-width="2.5"/>`;
b += `<line x1="${X(0) - 30}" y1="${AY}" x2="${X(9) + 30}" y2="${AY}" stroke="${C.ink}" stroke-width="3"/>`;
const pts = [[0, 'Abnormal', C.rust, 'Rejected'], [1, 'Extreme', C.mustard, 'Accepted'], [4, 'Normal', C.tealDark, 'Accepted'], [8, 'Extreme', C.mustard, 'Accepted'], [9, 'Abnormal', C.rust, 'Rejected']];
for (let v = 0; v <= 9; v++) b += T(X(v), AY + 48, String(v), { size: 18, weight: 700, anchor: 'middle' });
pts.forEach(([v, type, col, res]) => {
  b += `<circle cx="${X(v)}" cy="${AY}" r="13" fill="${col}" stroke="${C.ink}" stroke-width="2.5"/>`;
  b += T(X(v), AY - 34, type, { size: 16, weight: 700, anchor: 'middle', fill: col === C.mustard ? C.olive : col });
  b += T(X(v), AY + 76, res, { size: 15, anchor: 'middle', fill: C.muted });
});
b += tc((X(1) + X(8)) / 2, 150, ['Valid range: 1 to 8, both ends accepted'], { size: 16, fill: C.tealDark, weight: 700 });
const rows = [['4', 'Normal', 'Accepted'], ['1', 'Extreme', 'Accepted'], ['8', 'Extreme', 'Accepted'], ['0', 'Abnormal', 'Rejected'], ['9', 'Abnormal', 'Rejected'], ['3.5', 'Abnormal (not a whole number)', 'Rejected'], ['"four"', 'Abnormal (wrong type)', 'Rejected']];
const t = table(20, 340, [180, 440, 240], ['Data', 'Type', 'Expected'], rows, { size: 17 });
b += t.svg;

export const figures = [{
  name: '01-test-data-types',
  after: '## Test data',
  svg: svg(W, Math.ceil(340 + t.h + 30), 'Normal, extreme and abnormal test data', b),
  alt: 'A number line from 0 to 9 for a field that accepts a whole number from 1 to 8. The values 1, 4 and 8 are accepted: 4 is normal and 1 and 8 are extreme, at the edges of the range. The values 0 and 9 are abnormal and rejected. A table also lists 3.5 and the text "four" as abnormal data that is rejected.',
  caption: 'Test data for a field that accepts whole numbers 1 to 8: normal data is typical, extreme data sits at the limits (both accepted), abnormal data is rejected.',
}];
