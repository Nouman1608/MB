// Access modifier summary (notes: "Access summary").
import { C, svg, t } from '../style.mjs';
import { W, table, ctext } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-encapsulation';
const rows = [
  ['Modifier', 'Same class', 'Subclass', 'Other classes', 'Python', 'Class diagram'],
  ['Public', 'Yes', 'Yes', 'Yes', 'name', '+'],
  ['Protected', 'Yes', 'Yes', 'No', '_name', '#'],
  ['Private', 'Yes', 'No', 'No', '__name', '−'],
];
let b = table(45, 130, [130, 130, 110, 150, 120, 160], rows, { rh: 64, size: 20, fills: (r, c) => (rows[r][c] === 'No' ? C.cream : rows[r][c] === 'Yes' ? C.tealLight : '#ffffff'), bold: (r, c) => c === 0 });
b += ctext(450, 130 + 4 * 64 + 44, 'Can the code in this column use the property or method?', { size: 18, fill: C.muted });
b += t(40, 130 + 4 * 64 + 84, 'Key: teal cell = access allowed (Yes); cream cell = access not allowed (No).', { size: 16, fill: C.muted });
export const figures = [{
  name: '01-access-summary',
  after: '## Access modifiers',
  svg: svg(W, 130 + 4 * 64 + 112, 'Public, protected and private access', b),
  alt: 'Table. Public: same class yes, subclass yes, other classes yes, Python name, class diagram plus. Protected: yes, yes, no, _name, hash. Private: yes, no, no, __name, minus.',
  caption: 'Public is open to all code, protected to the class and its subclasses, and private to the class only, with the Python and class-diagram notations for each.',
}];
