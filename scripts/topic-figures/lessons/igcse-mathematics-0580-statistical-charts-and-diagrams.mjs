// Cambridge IGCSE Mathematics 0580 statistical charts: the notes' stem-and-leaf example 23, 31, 27, 45, 38, 31, 42, 29, 35, 40.
import { C, S, fig, t, line, rect, halo, steps, ck } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'igcse-mathematics-0580-statistical-charts-and-diagrams';
export const needles = ['23, 31, 27, 45, 38, 31, 42, 29, 35, 40', 'median is (31 + 35) ÷ 2 = 33'];
const data = [23, 31, 27, 45, 38, 31, 42, 29, 35, 40];
const sorted = [...data].sort((a, b) => a - b);
const rows = {};
sorted.forEach((v) => { const s = Math.floor(v / 10); (rows[s] = rows[s] || []).push(v % 10); });
ck(sorted[0], 23); ck(sorted[9], 45); ck(sorted[9] - sorted[0], 22);
ck((sorted[4] + sorted[5]) / 2, 33); ck(sorted[4], 31); ck(sorted[5], 35);
const mode = sorted.find((v) => sorted.filter((u) => u === v).length === 2); ck(mode, 31);
const o = [];
const x0 = 120, y0 = 200, rh = 60, dx = 56;
o.push(t(x0 - 30, y0 - 48, 'Stem', { size: 18, weight: 700, anchor: 'end', fill: C.muted }), t(x0 + 22, y0 - 48, 'Leaves', { size: 18, weight: 700, fill: C.muted }));
const stems = Object.keys(rows).map(Number);
o.push(line(x0, y0 - 34, x0, y0 + (stems.length - 1) * rh + 30, C.ink, 4));
let idx = 0;
stems.forEach((s, r) => {
  const y = y0 + r * rh;
  o.push(t(x0 - 22, y + 12, String(s), { size: 36, weight: 700, anchor: 'end' }));
  rows[s].forEach((leaf, i) => {
    const med = idx === 4 || idx === 5; idx++;
    o.push(t(x0 + 36 + i * dx, y + 12, String(leaf), { size: 36, weight: 700, fill: med ? C.rust : C.ink }));
  });
});
o.push(t(x0 - 70, y0 + 3 * rh + 14, 'Key: 2 | 3 means 23', { size: 22, weight: 700, fill: C.tealDark }));
o.push(steps(470, 110, 400, 'Read from the diagram', [
  ['Smallest 23, largest 45', {}],
  ['Range 45 − 23 = 22', {}],
  ['Mode 31', {}],
  ['Median: (31 + 35) ÷ 2 = 33', { weight: 700, fill: C.rust, size: 19 }],
  ['Orange leaves: the 5th and 6th values', { size: 17, fill: C.muted }],
], { size: 20 }).svg);
export const figures = [fig('01-stem-and-leaf', '## 9.4 (d) Stem-and-leaf diagrams',
  S(440, 'A stem-and-leaf diagram', o.join('\n')),
  'A stem-and-leaf diagram of ten values with stems 2, 3 and 4. Stem 2 has leaves 3, 7, 9; stem 3 has leaves 1, 1, 5, 8; stem 4 has leaves 0, 2, 5. The key says 2 | 3 means 23. Beside it: smallest 23, largest 45, range 22, mode 31 and median 33.',
  'Stem-and-leaf diagram of 23, 31, 27, 45, 38, 31, 42, 29, 35, 40 with key 2 | 3 means 23: smallest 23, largest 45, range 22, mode 31, median (31 + 35) ÷ 2 = 33.')];
