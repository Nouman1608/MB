// Cambridge O Level Mathematics 4024 using a calculator: early rounding example 2.34 × 5.67 × 1.5 (notes).
import { assert, C, svg, panel, t, W, fig, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-using-a-calculator';
export const notesAfter = '## Early rounding: example';
export const needles = ['2.34', '5.67', '19.9017'];

const full = 2.34 * 5.67 * 1.5; assert.ok(near(full, 19.9017, 1e-9)); assert.equal(+full.toPrecision(3), 19.9);
assert.ok(near(2.34 * 5.67, 13.2678, 1e-9)); assert.ok(near(13.3 * 1.5, 19.95, 1e-9));
const o = [];
o.push(panel(60, 160, 380, 300));
o.push(t(90, 205, 'Do not round part way', { size: 22, weight: 700, fill: C.tealDark }));
o.push(t(90, 255, '2.34 × 5.67 × 1.5', { size: 22 }));
o.push(t(90, 300, '= 19.9017', { size: 22 }));
o.push(t(90, 360, '= 19.9', { size: 40, weight: 700, fill: C.tealDark }));
o.push(t(90, 400, '(3 s.f., rounded once, at the end)', { size: 17, fill: C.muted }));
o.push(panel(460, 160, 380, 300));
o.push(t(490, 205, 'Rounded too early', { size: 22, weight: 700, fill: C.rust }));
o.push(t(490, 255, '2.34 × 5.67 = 13.2678 → 13.3', { size: 22 }));
o.push(t(490, 300, '13.3 × 1.5 = 19.95', { size: 22 }));
o.push(t(490, 360, '→ 20.0', { size: 40, weight: 700, fill: C.rust }));
o.push(t(490, 400, '(3 s.f.)', { size: 17, fill: C.muted }));
o.push(t(450, 500, '19.9 and 20.0 differ, so the early rounding is wrong.', { size: 22, weight: 700, anchor: 'middle' }));
o.push(t(450, 540, 'Accuracy marks are lost if rounding is done too early.', { size: 19, anchor: 'middle', fill: C.muted }));
export const figures = [fig('01-early-rounding', '### Do not round in the middle',
  svg(W, 580, 'Do not round in the middle of a calculation', o.join('\n'), '2.34 × 5.67 × 1.5 to 3 significant figures'),
  'Two panels. On the left, 2.34 times 5.67 times 1.5 is 19.9017, which is 19.9 to 3 significant figures. On the right, rounding 2.34 times 5.67 = 13.2678 to 13.3 first gives 13.3 times 1.5 = 19.95, which is 20.0. The answers differ, so the early rounding is wrong.',
  '2.34 × 5.67 × 1.5 = 19.9017 = 19.9 (3 s.f.), but rounding 13.2678 to 13.3 first gives 20.0, so rounding part way is wrong.')];
