// Edexcel IGCSE Mathematics A (4MA1) 1.7 B: sharing in the ratio 4 : 7 (the notes' three ways of being given the information).
import { assert, C, svg, t, line, rect, panel, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-ratio-and-proportion';

assert.equal(66 / 11, 6); assert.equal(4 * 6, 24); assert.equal(7 * 6, 42);
assert.equal(56 / 7, 8); assert.equal(4 * 8, 32);
assert.equal(18 / 3, 6);
const o = [];
const x0 = 80, pw = 70; // 11 parts of 70 px = 770
o.push(t(450, 150, 'Share 66 in the ratio 4 : 7', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
for (let i = 0; i < 11; i++) o.push(rect(x0 + i * pw, 250, pw, 80, i < 4 ? C.teal : C.cream, C.ink, 2.5), t(x0 + (i + 0.5) * pw, 298, '6', { size: 22, weight: 700, anchor: 'middle' }));
const brace = (xa, xb, y, label, col) => line(xa, y, xb, y, col, 4) + line(xa, y - 8, xa, y + 8, col, 4) + line(xb, y - 8, xb, y + 8, col, 4) + t((xa + xb) / 2, y + 34, label, { size: 20, weight: 700, anchor: 'middle', fill: col });
o.push(brace(x0 + 4, x0 + 4 * pw - 4, 360, '4 parts = 24', C.tealDark));
o.push(brace(x0 + 4 * pw + 4, x0 + 11 * pw - 4, 360, '7 parts = 42', C.olive));
o.push(brace(x0 + 4, x0 + 11 * pw - 4, 225, '11 parts = 66, so 1 part = 66 ÷ 11 = 6', C.ink).replace(/y="259"/, 'y="203"'));
o.push(panel(60, 440, 780, 150));
o.push(t(90, 480, 'You are given…', { size: 17, weight: 700, fill: C.muted }));
o.push(t(90, 512, 'The total (66):   divide by 11 parts', { size: 18 }), t(520, 512, '1 part = 6, so 24 and 42', { size: 18, weight: 700, fill: C.tealDark }));
o.push(t(90, 542, 'One share (larger is 56):   divide by 7', { size: 18 }), t(520, 542, '1 part = 8, so smaller = 32', { size: 18, weight: 700, fill: C.tealDark }));
o.push(t(90, 572, 'The difference (18):   divide by 3', { size: 18 }), t(520, 572, '1 part = 6, so 24 and 42', { size: 18, weight: 700, fill: C.tealDark }));
export const figures = [fig('01-sharing-in-a-ratio', '## Dividing in a ratio (1.7 B)',
  svg(W, 625, 'Sharing in a ratio: find one part', o.join('\n')),
  'A bar of 11 equal parts, each worth 6, split into 4 parts (24) and 7 parts (42) to share 66 in the ratio 4 : 7, with a table showing how to start when given the total, one share or the difference.',
  'Share 66 in the ratio 4 : 7: 11 parts, 1 part = 6, shares 24 and 42. Starting from one share (56) or the difference (18) gives the same part values.')];
