// Diagnosis test results on 1,000 patients (notes: "Worked reminders").
import assert from 'node:assert/strict';
import { C, svg } from '../style.mjs';
import { W, ctext } from '../_oxa-cs-helpers.mjs';
import { grid2 } from '../_oxa-cs-b00.mjs';
export const slug = 'oxfordaqa-a-level-computer-science-9645-applications-of-artificial-intelligence';
const TP = 45, FN = 5, FP = 20, TN = 930;
assert.equal(TP + FN, 50); assert.equal(FP + TN, 950); assert.equal(TP + FN + FP + TN, 1000);
assert.equal((TP + TN) / 1000, 0.975); assert.equal(TP / 50, 0.9); assert.equal(Math.round((TP / (TP + FP)) * 100), 69);
let b = ctext(450, 130, 'Tested on 1,000 patients: 50 ill, 950 healthy', { size: 20, weight: 700 });
b += grid2(80, 160, 300, 100, ['System says ill', 'System says healthy'], ['Patient is ill', 'Patient is healthy'], [
  [['45 true positives', C.teal], ['5 false negatives', C.rust + '55']],
  [['20 false positives', C.cream], ['930 true negatives', C.teal]],
]);
b += ctext(450, 450, ['Teal = correct.  Orange = ill patient wrongly cleared.  Yellow = healthy patient wrongly flagged.'], { size: 16, fill: C.muted });
b += ctext(450, 500, 'Overall accuracy: (45 + 930) / 1,000 = 97.5%', { size: 18, weight: 700 });
b += ctext(450, 532, 'Ill patients found: 45 / 50 = 90%', { size: 18, weight: 700 });
b += ctext(450, 564, 'Flagged patients who are ill: 45 / 65 = about 69%', { size: 18, weight: 700 });
export const figures = [{
  name: '01-diagnosis-results',
  after: '## Medical diagnosis',
  svg: svg(W, 600, 'Medical diagnosis: test results', b),
  alt: 'A two by two table for 1,000 patients. Ill patients: 45 true positives and 5 false negatives. Healthy patients: 20 false positives and 930 true negatives. Overall accuracy is 97.5 per cent, ill patients found 90 per cent, and flagged patients who are ill about 69 per cent.',
  caption: 'Results for 1,000 patients (50 ill, 950 healthy): 45 true positives, 5 false negatives, 20 false positives, 930 true negatives.',
}];
