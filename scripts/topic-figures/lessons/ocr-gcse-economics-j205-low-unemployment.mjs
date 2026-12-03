// Figure for OCR GCSE Economics J205, Low unemployment (3.2). The four types of unemployment and the test that separates cyclical from structural; no numbers.
import { C, grid, t } from '../ocr-gcse-economics-helpers.mjs';

export const slug = 'ocr-gcse-economics-j205-low-unemployment';

function fig() {
  const g = grid('The four types of unemployment', [
    { head: 'Type', w: 190 },
    { head: 'Cause', w: 650, fill: C.tealLight, edge: C.tealDark },
  ], [
    ['Cyclical', 'Falling total demand in a downturn'],
    ['Frictional', 'Short spells between jobs'],
    ['Seasonal', 'Demand changes with the time of year'],
    ['Structural', 'Long-term mismatch of skills or location after an industry declines or technology changes'],
  ], { size: 18, rowPad: 18 });
  const y = g.bottom + 12;
  const extra = [
    t(450, y + 22, 'Test: if demand recovers, will the job return?', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }),
    t(450, y + 52, 'Yes: cyclical.   No: structural.', { size: 18, anchor: 'middle' }),
    t(450, y + 82, 'Automation job losses are structural.', { size: 16, anchor: 'middle', fill: C.muted }),
  ].join('');
  return g.svg(extra, 110);
}

export const figures = [{
  name: '01-four-types',
  after: '## The four types',
  svg: fig(),
  alt: 'Table of the four types of unemployment: cyclical (falling total demand), frictional (short spells between jobs), seasonal (demand changes with the year) and structural (long-term mismatch). A test asks whether the job returns when demand recovers: yes means cyclical, no means structural.',
  caption: 'Ask whether the job comes back when demand recovers to tell cyclical from structural unemployment.',
}];
