// OCR GCSE Maths J560 5.03 Discrete growth and decay: multipliers and repeated change.
import { C, t, make, box, card } from '../ocr-gcse-maths-j560-helpers.mjs';
import { arrow } from '../style.mjs';
export const slug = 'ocr-gcse-mathematics-j560-discrete-growth-and-decay';
const o = [];
// chain: A0 -> x m -> A1 -> x m -> A2 ... An
const nodes = [['A₀', 'start'], ['A₁', ''], ['A₂', ''], ['Aₙ', 'after n intervals']];
const xs = [60, 270, 480, 690];
nodes.forEach(([a, b], i) => {
  o.push(box(xs[i], 135, 150, 70, [[a, { size: 28, weight: 700 }], ...(b ? [[b, { size: 15, fill: C.muted }]] : [])], { fill: i === 3 ? '#f2e7b8' : '#ffffff', size: 18 }));
  if (i < 3) o.push(arrow(xs[i] + 156, 170, xs[i + 1] - 8, 170, { w: 4, color: C.tealDark, marker: 'ahT' }), t((xs[i] + xs[i + 1] + 150) / 2, 156, '× m', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
});
o.push(t(450, 255, 'Higher tier formula: Aₙ = A₀ × mⁿ   (A₀ start, m multiplier, n intervals)', { size: 18, anchor: 'middle', fill: C.muted }));
o.push(card(25, 285, 275, 110, 'Increase by r%', { headFill: C.tealDark }));
o.push(t(162, 365, '× (1 + r/100)', { size: 28, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(card(312, 285, 275, 110, 'Decrease by r%', { headFill: C.rust }));
o.push(t(450, 365, '× (1 − r/100)', { size: 28, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(card(600, 285, 275, 110, 'Same change n times', { headFill: C.olive }));
o.push(t(737, 365, '× multiplierⁿ', { size: 28, weight: 700, anchor: 'middle', fill: C.olive }));
o.push(box(25, 420, 425, 76, [['Never add or subtract percentages', { weight: 700 }], 'applied one after another.'], { size: 19, fill: '#f6e3d8', edge: C.rust }));
o.push(box(465, 420, 410, 76, [['Working backwards', { weight: 700 }], 'original = final ÷ multiplierⁿ'], { size: 19, fill: '#e6f1ef', edge: C.tealDark }));
export const figures = [{
  name: '01-multipliers', after: '## Multipliers',
  svg: make('growth', 530, 'Growth and decay with multipliers', o, 'Multiply once for each interval'),
  alt: 'A chain from A0 to A1 to A2 to An, each step multiplying by m, giving An equals A0 times m to the power n. Below: increase by r percent is multiply by 1 plus r over 100; decrease by r percent is multiply by 1 minus r over 100; the same change n times is multiply by the multiplier to the power n. Never add percentages applied one after another; to work backwards divide the final value by the multiplier to the power n.',
  caption: 'One multiplier per interval: repeat it n times with a power, and divide by the same power to work backwards.',
}];
