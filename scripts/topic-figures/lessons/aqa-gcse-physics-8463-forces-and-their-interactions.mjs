// AQA GCSE Physics 8463, Forces and their interactions (4.5.1). Interaction pair versus balanced forces on one object (book on a table).
import { svg, panel, t, arrow } from '../style.mjs';
import { C } from '../aqa-gcse-physics-helpers.mjs';

export const slug = 'aqa-gcse-physics-8463-forces-and-their-interactions';

function pairs() {
  const o = [];
  // table and book
  o.push(`<rect x="50" y="330" width="380" height="28" fill="${C.rock}" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(`<rect x="60" y="358" width="20" height="80" fill="${C.rock}" stroke="${C.ink}" stroke-width="3"/><rect x="400" y="358" width="20" height="80" fill="${C.rock}" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(`<rect x="130" y="270" width="160" height="60" fill="${C.cream}" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(t(210, 292, 'book', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(t(330, 350, 'table', { size: 16, weight: 700, anchor: 'start' }));
  // weight of the book (blue), starts on the book
  o.push(arrow(210, 305, 210, 400, { color: C.blue, w: 4 }));
  o.push(t(200, 410, 'weight', { size: 15, weight: 700, fill: C.blue, anchor: 'end' }));
  o.push(t(200, 430, 'of book', { size: 15, weight: 700, fill: C.blue, anchor: 'end' }));
  // interaction pair (rust): table on book (up) and book on table (down)
  o.push(arrow(260, 330, 260, 212, { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(t(274, 232, 'table pushes', { size: 15, weight: 700, fill: C.rust }));
  o.push(t(274, 252, 'up on book', { size: 15, weight: 700, fill: C.rust }));
  o.push(arrow(260, 330, 260, 448, { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(t(274, 420, 'book pushes', { size: 15, weight: 700, fill: C.rust }));
  o.push(t(274, 440, 'down on table', { size: 15, weight: 700, fill: C.rust }));
  o.push(t(210, 150, 'Book on a table', { size: 18, weight: 700, anchor: 'middle' }));
  // legend panel
  o.push(panel(450, 130, 410, 330));
  o.push(t(470, 185, 'Interaction pair', { size: 19, weight: 700, fill: C.rust }));
  o.push(t(470, 212, 'Book pushes down on the table;', { size: 16 }));
  o.push(t(470, 234, 'table pushes up on the book.', { size: 16 }));
  o.push(t(470, 262, 'Same type (contact), equal size, opposite', { size: 15, fill: C.muted }));
  o.push(t(470, 282, 'directions, on DIFFERENT objects.', { size: 15, fill: C.muted }));
  o.push(t(470, 335, 'Not an interaction pair', { size: 19, weight: 700, fill: C.blue }));
  o.push(t(470, 362, 'The book’s weight and the table’s push', { size: 16 }));
  o.push(t(470, 384, 'up on the book are equal and opposite,', { size: 16 }));
  o.push(t(470, 406, 'but they are different types of force', { size: 16 }));
  o.push(t(470, 428, 'acting on the SAME object.', { size: 16 }));
  return svg(900, 500, 'Interaction pairs', o.join('\n'));
}

export const figures = [
  { name: '01-interaction-pairs', after: '## 4.5.1.2 Contact and non-contact forces', svg: pairs(),
    alt: 'A book resting on a table. The weight of the book acts down on the book and the push of the table acts up on the book: these are equal and opposite but are different types of force on the same object, so they are not an interaction pair. The interaction pair is the book pushing down on the table and the table pushing up on the book: the same type of force, equal in size, opposite in direction and on different objects.',
    caption: 'An interaction pair is the same type of force, equal and opposite, on different objects.' },
];
