// Cambridge O Level Mathematics 4024 8.1 Introduction to probability: Venn diagram, 30 students, F 18, T 12, both 5 (notes worked pattern).
import { assert, C, svg, panel, t, rect, circle, W, fig } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-introduction-to-probability';
export const notesAfter = '## Worked patterns';
export const needles = ['30 students', '18', '12'];

const total = 30, F = 18, T = 12, both = 5;
const onlyF = F - both, onlyT = T - both, neither = total - (onlyF + both + onlyT);
assert.deepEqual([onlyF, onlyT, neither], [13, 7, 5]);
assert.equal(onlyF + both + onlyT + neither, total);
assert.equal(onlyF + both + onlyT, 25); assert.equal(25 / 30, 5 / 6);
const o = [];
o.push(rect(60, 140, 780, 420, '#ffffff', C.ink, 3, 8));
o.push(t(84, 176, '30 students', { size: 20, weight: 700, fill: C.muted }));
const cy = 350, r = 150, cxF = 340, cxT = 520;
o.push(`<circle cx="${cxF}" cy="${cy}" r="${r}" fill="${C.tealLight}" fill-opacity="0.8" stroke="${C.tealDark}" stroke-width="4"/>`);
o.push(`<circle cx="${cxT}" cy="${cy}" r="${r}" fill="${C.cream}" fill-opacity="0.8" stroke="${C.olive}" stroke-width="4"/>`);
o.push(t(cxF - 80, cy - r - 12, 'F  (18)', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(t(cxT + 80, cy - r - 12, 'T  (12)', { size: 22, weight: 700, anchor: 'middle', fill: C.olive }));
o.push(t(cxF - 50, cy + 12, String(onlyF), { size: 38, weight: 700, anchor: 'middle' }));
o.push(t((cxF + cxT) / 2, cy + 12, String(both), { size: 38, weight: 700, anchor: 'middle' }));
o.push(t(cxT + 50, cy + 12, String(onlyT), { size: 38, weight: 700, anchor: 'middle' }));
o.push(t(110, 520, String(neither), { size: 38, weight: 700, anchor: 'middle' }));
o.push(t(110, 548, 'neither', { size: 16, anchor: 'middle', fill: C.muted }));
o.push(t(cxF - 50, cy + 40, 'F only', { size: 15, anchor: 'middle', fill: C.muted }));
o.push(t((cxF + cxT) / 2, cy + 40, 'both', { size: 15, anchor: 'middle', fill: C.muted }));
o.push(t(cxT + 50, cy + 40, 'T only', { size: 15, anchor: 'middle', fill: C.muted }));
o.push(panel(60, 580, 780, 100));
o.push(t(84, 620, 'Only F = 18 − 5 = 13,  only T = 12 − 5 = 7,  neither = 30 − 25 = 5', { size: 19 }));
o.push(t(84, 658, 'P(F or T) = (13 + 5 + 7) ÷ 30 = 25/30 = 5/6', { size: 23, weight: 700, fill: C.tealDark }));
export const figures = [fig('01-venn-probability', '## Probability from a Venn diagram',
  svg(W, 720, 'Probability from a Venn diagram', o.join('\n'), '30 students: F has 18, T has 12 and 5 are in both'),
  'A Venn diagram of 30 students with two overlapping circles F and T. Only F has 13, both has 5, only T has 7 and 5 students are in neither. The probability of F or T is 25 over 30, which is 5 over 6.',
  'Venn diagram for 30 students with F = 18, T = 12 and 5 in both: only F = 13, only T = 7, neither = 5, so P(F or T) = 25/30 = 5/6.')];
