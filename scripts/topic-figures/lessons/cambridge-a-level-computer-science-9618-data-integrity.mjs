// The seven validation checks (revision notes, "Validation checks").
import { C, svg, t, panel } from '../style.mjs';
import { W, table, ctext } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-data-integrity';

const rows = [
  ['Check', 'Tests', 'Pseudocode idea'],
  ['Range', 'Between two limits', 'Mark >= 0 AND Mark <= 100'],
  ['Limit', 'One limit only', 'Quantity >= 1'],
  ['Length', 'Number of characters', 'LENGTH(Code) = 6'],
  ['Format', 'Pattern of characters', ['Check each MID(Code, Index, 1)', 'against the pattern']],
  ['Presence', 'Not empty', 'Name <> ""'],
  ['Existence', 'Found in a set of allowed values', 'Linear search of a table or array'],
  ['Check digit', ['Last digit matches one calculated', 'from the others'], 'Recalculate and compare'],
];
let body = table(30, 130, [130, 330, 380], rows, { rh: 54, size: 16, aligns: ['l', 'l', 'l'], bold: (r, c) => c === 0 });
body += ctext(W / 2, 600, 'Validation checks that data is reasonable and allowed; it cannot tell whether the data is correct.', { size: 17, fill: C.muted });

export const figures = [{
  name: '01-validation-checks',
  after: '## The validation checks',
  svg: svg(W, 640, 'The seven validation checks', body),
  alt: 'A table of validation checks with what each tests and a pseudocode idea. Range: between two limits, Mark >= 0 AND Mark <= 100. Limit: one limit only, Quantity >= 1. Length: number of characters, LENGTH(Code) = 6. Format: pattern of characters, check each MID(Code, Index, 1) against the pattern. Presence: not empty, Name <> "". Existence: found in a set of allowed values, linear search of a table or array. Check digit: last digit matches one calculated from the others, recalculate and compare.',
  caption: 'Validation checks: range, limit, length, format, presence, existence and check digit.',
}];
