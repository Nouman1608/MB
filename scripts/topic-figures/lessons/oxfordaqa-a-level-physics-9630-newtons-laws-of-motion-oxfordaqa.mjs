import { C, svg, panel, t, line, rect, ray, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-newtons-laws-of-motion-oxfordaqa');
export { slug, figures };

const body = (cx, cy, w, h, label, fill = C.sand) => rect(cx - w / 2, cy - h / 2, w, h, fill, C.ink, 3) + t(cx, cy + 6, label, { size: 17, weight: 700, anchor: 'middle' });
const two = (cx, y, a, b2, col) => [t(cx, y, a, { size: 15, weight: 700, anchor: 'middle', fill: col }), t(cx, y + 20, b2, { size: 15, weight: 700, anchor: 'middle', fill: col })].join('');

{
  let b = panel(30, 100, 840, 460);
  // column 1: contact pair
  b += t(170, 140, 'Pair 1: contact', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += body(170, 280, 100, 50, 'book') + body(170, 335, 190, 40, 'table', C.rock);
  b += ray(206, 270, 206, 205, C.tealDark, 4.5) + two(206, 170, 'table pushes', 'book up', C.tealDark).replace('y="170"', 'y="170"');
  b += ray(230, 340, 230, 410, C.tealDark, 4.5) + two(230, 440, 'book pushes', 'table down', C.tealDark);
  // column 2: gravitational pair
  b += t(450, 140, 'Pair 2: gravitational', { size: 18, weight: 700, anchor: 'middle', fill: C.rust });
  b += body(450, 230, 100, 50, 'book') + body(450, 400, 230, 44, 'Earth', C.teal);
  b += ray(414, 240, 414, 330, C.rust, 4.5) + ray(480, 400, 480, 305, C.rust, 4.5);
  b += t(400, 300, 'Earth pulls', { size: 15, weight: 700, anchor: 'end', fill: C.rust }) + t(400, 320, 'book down', { size: 15, weight: 700, anchor: 'end', fill: C.rust });
  b += t(492, 335, 'book pulls', { size: 15, weight: 700, fill: C.rust }) + t(492, 355, 'Earth up', { size: 15, weight: 700, fill: C.rust });
  // column 3: not a pair
  b += t(730, 140, 'Not a pair', { size: 18, weight: 700, anchor: 'middle' });
  b += body(730, 280, 100, 50, 'book');
  b += ray(768, 268, 768, 205, C.tealDark, 4.5) + two(768, 170, 'normal force', 'on the book', C.tealDark);
  b += ray(768, 292, 768, 360, C.rust, 4.5) + two(768, 390, 'weight of', 'the book', C.rust);
  b += t(730, 440, 'same object, different types', { size: 15, weight: 700, anchor: 'middle', fill: C.muted });
  b += line(305, 130, 305, 470, C.panelEdge, 2) + line(595, 130, 595, 470, C.panelEdge, 2);
  b += t(450, 520, 'A genuine pair: same type, equal size, opposite direction, different objects.', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' });
  add('01-third-law-pairs',
    svg(900, 590, 'Newton’s third law pairs', b),
    'Three diagrams. The first shows a contact pair: the table pushes the book up and the book pushes the table down. The second shows a gravitational pair: the Earth pulls the book down and the book pulls the Earth up. The third shows the weight of the book and the normal force on the book, which are not a third law pair because they act on the same object and are different types of force.',
    'Third-law pairs act on different objects and are the same type of force; the weight of a book and the normal force on it are not a pair.',
    '## Identifying third-law pairs');
}
