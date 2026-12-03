// Cambridge A Level Economics 9708, 1.6 Classification of goods and services: the sorting test.
import { C, svg, box, arr, cap, panel, t } from '../cambridge-a-economics-helpers.mjs';

export const slug = 'cambridge-a-level-economics-9708-classification-of-goods-and-services';

function sorting() {
  const o = [];
  o.push(cap(450, 128, 'Test 1 and 2: scarcity, then excludable and rival', C.tealDark, 19, 'middle'));
  o.push(box(300, 146, 300, 56, '1. Is it scarce?', { fill: C.cream }));
  o.push(arr(300, 190, 190, 244, 'rust'));
  o.push(t(222, 214, 'No', { size: 17, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(box(40, 248, 300, 70, ['Free good', 'no opportunity cost'], { fill: C.tealLight }));
  o.push(arr(450, 202, 450, 246, 'teal'));
  o.push(t(468, 230, 'Yes', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(box(360, 250, 480, 66, ['2. Can non-payers be excluded, and does one', "person's use reduce what is left for others?"], { fill: C.cream, size: 16 }));
  o.push(arr(420, 316, 170, 372, 'ink'));
  o.push(arr(560, 316, 445, 372, 'ink'));
  o.push(arr(700, 316, 735, 372, 'ink'));
  o.push(box(30, 376, 260, 90, ['Excludable and rival', 'Private (economic) good'], { fill: C.tealLight }));
  o.push(box(310, 376, 270, 90, ['Non-excludable and', 'non-rival: public good'], { fill: C.tealLight }));
  o.push(box(600, 376, 270, 90, ['One property only:', 'not a public good', '(say which fails)'], { fill: '#fff', size: 16 }));

  o.push(cap(450, 512, 'Test 3 is separate: do consumers misjudge the value to themselves?', C.tealDark, 19, 'middle'));
  o.push(box(30, 532, 260, 84, ['Underestimate the', 'benefit: merit good'], { fill: C.cream }));
  o.push(box(310, 532, 270, 84, ['Underestimate the', 'harm: demerit good'], { fill: C.cream }));
  o.push(box(600, 532, 270, 84, ['Neither: no', 'information problem'], { fill: '#fff' }));
  o.push(panel(30, 640, 840, 60, '#fff', C.panelEdge));
  o.push(t(450, 677, 'Test 3 is independent of tests 1 and 2: a vaccination is a private good and a merit good.', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  return svg(900, 730, 'Sorting goods and services', o.join('\n'));
}

export const figures = [
  { name: '01-sorting-test', after: '## Two separate questions', svg: sorting(),
    alt: 'Flowchart. Test 1: is the good scarce? If not, it is a free good with no opportunity cost. If scarce, test 2 asks whether non-payers can be excluded and whether one person\'s use reduces what is left. Excludable and rival is a private good; non-excludable and non-rival is a public good; one property only is not a public good. Test 3 is separate: consumers who underestimate the benefit make a merit good, those who underestimate the harm make a demerit good, otherwise there is no information problem.',
    caption: 'Sorting test: scarcity, then the two public-good properties, then a separate information test.' },
];
