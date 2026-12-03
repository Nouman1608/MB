// Edexcel IGCSE Mathematics A (4MA1) 3.1: linear nth terms, the two sequences in the notes (7, 10, 13, 16 and 20, 17, 14, 11).
import { assert, C, svg, t, arrow, box, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-sequences';

const seqs = [
  { terms: [7, 10, 13, 16], d: 3, nth: '3n + 4', f: (n) => 3 * n + 4, y: 230, col: C.tealDark, mk: 'ahT', lab: 'd = 3' },
  { terms: [20, 17, 14, 11], d: -3, nth: '23 − 3n', f: (n) => 23 - 3 * n, y: 450, col: C.rust, mk: 'ahR', lab: 'd = −3' },
];
const o = [];
seqs.forEach((s) => {
  s.terms.forEach((v, i) => { assert.equal(s.f(i + 1), v); if (i) assert.equal(v - s.terms[i - 1], s.d); });
  // nth term = dn + (first term - d)
  assert.equal(s.d * 1 + (s.terms[0] - s.d), s.terms[0]);
  const xs = [90, 240, 390, 540];
  o.push(t(50, s.y - 62, 'n', { size: 17, weight: 700, fill: C.muted }));
  xs.forEach((x, i) => {
    o.push(t(x, s.y - 62, String(i + 1), { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
    o.push(box(x, s.y, 84, 64, [String(s.terms[i])], { size: 24, edge: s.col }));
    if (i < 3) {
      o.push(arrow(x + 46, s.y, xs[i + 1] - 48, s.y, { color: s.col, marker: s.mk }));
      o.push(t((x + xs[i + 1]) / 2, s.y - 16, (s.d > 0 ? '+ ' : '− ') + Math.abs(s.d), { size: 18, weight: 700, anchor: 'middle', fill: s.col }));
    }
  });
  o.push(t(620, s.y - 10, '…', { size: 26, weight: 700, fill: s.col }));
  o.push(t(670, s.y - 12, s.lab, { size: 18, weight: 700, fill: s.col }));
  o.push(t(670, s.y + 22, 'nth term: ' + s.nth, { size: 22, weight: 700, fill: s.col }));
});
o.push(t(450, 130, 'nth term of an arithmetic sequence = dn + (first term − d)', { size: 20, weight: 700, anchor: 'middle' }));
o.push(t(450, 340, 'A decreasing sequence has a negative coefficient of n: 23 − 3n, not 3n − 23.', { size: 17, anchor: 'middle', fill: C.muted }));
export const figures = [fig('01-linear-nth-term', '## The nth term of an arithmetic sequence (both tiers)',
  svg(W, 520, 'Finding the nth term of a linear sequence', o.join('\n')),
  'Two sequences with their common difference and nth term. 7, 10, 13, 16 goes up by 3 and has nth term 3n + 4. 20, 17, 14, 11 goes down by 3 and has nth term 23 − 3n.',
  'For an arithmetic sequence the nth term is dn + (first term − d): 7, 10, 13, 16, … is 3n + 4 and 20, 17, 14, 11, … is 23 − 3n.')];
