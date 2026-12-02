// OCR GCSE Maths J560 12.01 Sampling: the method for a simple random sample.
import { C, t, make, box } from '../ocr-gcse-maths-j560-helpers.mjs';
import { arrow, badge } from '../style.mjs';
export const slug = 'ocr-gcse-mathematics-j560-sampling';
const o = [];
const steps = [
  ['Get a full list of the population', '(the sampling frame).'],
  ['Number every member, using the same', 'number of digits (001, 002, …).'],
  ['Generate random numbers.'],
  ['Ignore any number with no matching', 'member, and any repeat.'],
  ['Stop when you reach the sample size.'],
];
steps.forEach((L, i) => {
  const y = 125 + i * 90;
  o.push(badge(60, y + 34, 22, String(i + 1)));
  o.push(box(100, y, 470, 68, L.map((s) => [s, {}]), { size: 20, fill: i === 2 ? '#f2e7b8' : '#ffffff' }));
  if (i < 4) o.push(arrow(335, y + 70, 335, y + 88, { w: 3 }));
});
o.push(box(610, 125, 265, 150, [['The result', { weight: 700 }], 'Every member has an', 'equal chance of selection.'], { size: 19, fill: '#e6f1ef', edge: C.tealDark }));
o.push(box(610, 295, 265, 150, [['Not bias', { weight: 700 }], 'A sample that looks', 'unusual by chance is not', 'bias.'], { size: 19, fill: '#ffffff' }));
export const figures = [{
  name: '01-random-sampling-steps', after: '## Simple random sampling',
  svg: make('samp', 590, 'Simple random sampling', o, 'Five steps'),
  alt: 'Five steps for a simple random sample: 1 get a full list of the population, the sampling frame; 2 number every member using the same number of digits; 3 generate random numbers; 4 ignore any number with no matching member and any repeat; 5 stop when you reach the sample size. The method gives every member an equal chance of selection. A sample that looks unusual by chance is not bias.',
  caption: 'Simple random sampling: list, number, draw random numbers, discard out-of-range and repeats, stop at the sample size.',
}];
