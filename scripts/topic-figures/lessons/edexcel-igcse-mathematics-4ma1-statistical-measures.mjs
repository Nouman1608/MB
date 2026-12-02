// Edexcel IGCSE Mathematics A (4MA1) 6.2: the notes' frequency-table mini example (values 1, 2, 3 with frequencies 5, 8, 7).
import { assert, C, svg, t, line, rect, panel, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-statistical-measures';

const values = [1, 2, 3], freq = [5, 8, 7];
const n = freq.reduce((a, b) => a + b, 0);
assert.equal(n, 20);
const data = []; values.forEach((v, i) => { for (let k = 0; k < freq[i]; k++) data.push(v); });
assert.equal(data.length, 20);
const median = (data[9] + data[10]) / 2;
assert.equal(data[9], 2); assert.equal(data[10], 2); assert.equal(median, 2);
const sumfx = values.reduce((s, v, i) => s + v * freq[i], 0);
assert.equal(sumfx, 42); assert.equal(sumfx / n, 2.1);
assert.equal(values[freq.indexOf(Math.max(...freq))], 2);
const fills = { 1: C.teal, 2: C.cream, 3: '#f6e2d6' };
const o = [];
const x0 = 50, bw = 40, y = 240;
o.push(t(450, 140, '20 values in order: 5 ones, 8 twos, 7 threes', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
data.forEach((v, i) => {
  const hi = i === 9 || i === 10;
  o.push(rect(x0 + i * bw, y, bw, 56, fills[v], hi ? C.rust : C.ink, hi ? 5 : 2));
  o.push(t(x0 + (i + 0.5) * bw, y + 37, String(v), { size: 24, weight: 700, anchor: 'middle' }));
  o.push(t(x0 + (i + 0.5) * bw, y - 10, String(i + 1), { size: 14, anchor: 'middle', fill: C.muted }));
});
const brace = (a, b, label, col) => line(x0 + a * bw + 3, y + 80, x0 + b * bw - 3, y + 80, col, 4) + line(x0 + a * bw + 3, y + 72, x0 + a * bw + 3, y + 88, col, 4) + line(x0 + b * bw - 3, y + 72, x0 + b * bw - 3, y + 88, col, 4) + t((x0 + a * bw + x0 + b * bw) / 2, y + 114, label, { size: 18, weight: 700, anchor: 'middle', fill: col });
o.push(brace(0, 5, '1 × 5 = 5', C.tealDark), brace(5, 13, '2 × 8 = 16', C.olive), brace(13, 20, '3 × 7 = 21', C.rust));
o.push(t(x0 + 10 * bw, y - 44, 'the 10th and 11th values are both 2, so the median is 2', { size: 18, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(panel(60, 430, 780, 120));
o.push(t(90, 470, 'Σfx = 5 + 16 + 21 = 42, Σf = 20, so the mean = 42 ÷ 20 = 2.1', { size: 20, weight: 700 }));
o.push(t(90, 504, 'Mode = 2: the value with the highest frequency (8), not the frequency itself.', { size: 18 }));
o.push(t(90, 534, 'Median: running totals 5, 13, 20 locate the middle values.', { size: 18, fill: C.muted }));
export const figures = [fig('01-frequency-table-averages', '## Data in a frequency table (both tiers)',
  svg(W, 580, 'Averages from a frequency table', o.join('\n')),
  'Twenty values in order: five 1s, eight 2s and seven 3s. The 10th and 11th values are both 2 so the median is 2. Σfx = 5 + 16 + 21 = 42 so the mean is 42 ÷ 20 = 2.1, and the mode is 2.',
  'Values 1, 2, 3 with frequencies 5, 8, 7: median 2 (10th and 11th values), mean 42 ÷ 20 = 2.1, mode 2.')];
