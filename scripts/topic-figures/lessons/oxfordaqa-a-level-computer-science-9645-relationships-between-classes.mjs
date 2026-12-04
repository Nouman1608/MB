// Library example: inheritance and association in a class diagram (notes: "Worked reminder: choosing relationships").
import { C, svg, t } from '../style.mjs';
import { W, cell, ctext, ln } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-relationships-between-classes';

let b = '';
const box = (x, y, name, extra) => cell(x, y, 200, extra ? 70 : 56, extra ? [name, extra] : [name], { size: 20, weight: 700, fill: C.tealLight, edge: C.tealDark, sw: 3, rx: 4 });
b += box(350, 130, 'Book') + box(40, 130, 'Library') + box(660, 130, 'Member');
b += box(350, 330, 'EBook', 'adds: file size');
// inheritance: hollow triangle at the base (Book) end
b += `<polygon points="450,188 435,218 465,218" fill="#ffffff" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>` + ln(450, 218, 450, 330, C.ink, 3);
b += t(470, 275, 'inheritance', { size: 17, weight: 700, fill: C.rust });
b += t(470, 297, 'EBook is a kind of Book', { size: 16 });
// associations: plain lines
b += ln(240, 158, 350, 158, C.ink, 3) + ln(550, 158, 660, 158, C.ink, 3);
b += ctext(295, 146, 'association', { size: 15, weight: 700, fill: C.rust });
b += ctext(605, 146, 'association', { size: 15, weight: 700, fill: C.rust });
b += ctext(140, 220, ['A library has a', 'collection of books'], { size: 16 });
b += ctext(760, 220, ['A member uses books', 'by borrowing them'], { size: 16 });

b += `<polygon points="86,440 74,462 98,462" fill="#ffffff" stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round"/>`;
b += t(114, 458, 'Inheritance: line with hollow triangle at the base class end', { size: 15 }).replace('x="74"', 'x="74"');
b += t(642, 458, 'Association: plain line', { size: 15 });

export const figures = [{
  name: '01-library-class-diagram',
  after: '## Class diagrams',
  svg: svg(W, 490, 'Class diagram: Book, EBook, Library and Member', b),
  alt: 'Class diagram. EBook inherits from Book, shown by a line with a hollow triangle at the Book end, because an e-book is a kind of book. Library and Book are linked by a plain association line, and Member and Book by another, because a library has a collection of books and a member uses books by borrowing them.',
  caption: 'Class diagram for a library: EBook inherits from Book; Library and Member are associated with Book.',
}];
