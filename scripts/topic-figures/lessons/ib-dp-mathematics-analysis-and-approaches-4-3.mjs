// IB AA 4.3: the notes' median of a frequency table (x = 0..3, f = 5, 8, 6, 2).
import { C, S, ibfig, t, rect, ck, arrow } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-4-3';
const xs = [0, 1, 2, 3], fs = [5, 8, 6, 2];
const n = fs.reduce((a, b) => a + b, 0); ck(n, 21);
const cf = []; fs.reduce((a, b, i) => (cf[i] = a + b), 0); if (cf.join() !== '5,13,19,21') throw new Error('cf');
const pos = (n + 1) / 2; ck(pos, 11);
const medVal = xs[cf.findIndex((c) => c >= pos)]; ck(medVal, 1);
const modeVal = xs[fs.indexOf(Math.max(...fs))]; ck(modeVal, 1);
const fills = [C.tealLight, C.cream, '#f3d9c9', '#d6e1f2'];
const cw = 36, x0 = 72, yTop = 200, ch = 46;
const o = [];
let k = 0;
const cells = [];
xs.forEach((x, gi) => { for (let j = 0; j < fs[gi]; j++) { cells.push(x); k++; } });
cells.forEach((x, i) => {
  const cx = x0 + i * cw;
  o.push(rect(cx, yTop, cw, ch, fills[x], C.ink, 2));
  o.push(t(cx + cw / 2, yTop + 30, String(x), { size: 20, weight: 700, anchor: 'middle' }));
});
// 11th cell highlight and pointer
const m = x0 + (pos - 1) * cw;
o.push(`<rect x="${m}" y="${yTop}" width="${cw}" height="${ch}" fill="none" stroke="${C.rust}" stroke-width="5"/>`);
o.push(arrow(m + cw / 2, 140, m + cw / 2, yTop - 6, { color: C.rust, marker: 'ahR' }));
o.push(t(m + cw / 2, 126, '11th value = median = 1', { size: 20, weight: 700, fill: C.rust, anchor: 'middle' }));
// group brackets and labels
let start = 0, cum = 0;
xs.forEach((x, gi) => {
  const a = x0 + start * cw, b = x0 + (start + fs[gi]) * cw; cum += fs[gi]; ck(cum, cf[gi]);
  o.push(`<path d="M${a + 3},${yTop + ch + 12} L${a + 3},${yTop + ch + 22} L${b - 3},${yTop + ch + 22} L${b - 3},${yTop + ch + 12}" fill="none" stroke="${C.ink}" stroke-width="2.5"/>`);
  const mx = (a + b) / 2;
  o.push(t(mx, yTop + ch + 50, `x = ${x}`, { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(mx, yTop + ch + 74, `f = ${fs[gi]}`, { size: 17, anchor: 'middle' }));
  o.push(t(mx, yTop + ch + 98, `CF = ${cf[gi]}`, { size: 17, anchor: 'middle', weight: 700, fill: C.tealDark }));
  start += fs[gi];
});
o.push(t(450, 420, 'Values 6 to 13 in order are all 1, so the 11th value is 1. Always locate the position first.', { size: 17, anchor: 'middle' }));
export const figures = [ibfig('01-median-frequency-table', '## Measures of central tendency',
  S(450, 'Median of a frequency table, n = 21', o.join('\n')),
  'Twenty-one ordered values drawn as a row of cells: five 0s, eight 1s, six 2s and two 3s, with cumulative frequencies 5, 13, 19 and 21. The 11th value lies in the block of 1s, so the median is 1.',
  'x = 0, 1, 2, 3 with frequencies 5, 8, 6, 2 (n = 21): the 11th value is in the block with cumulative frequency up to 13, so the median is 1.')];
