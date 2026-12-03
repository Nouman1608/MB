// A many-to-many relationship (pupils and teachers) resolved with a link table (revision notes, "Relationships").
import { C, svg, t, panel } from '../style.mjs';
import { W, cell, ln, arr, ctext } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-database-concepts';

// crow's foot at the end of a horizontal line that meets a box edge at x (side = 'left' if the box is to the left of the line)
const foot = (x, y, side) => {
  const d = side === 'left' ? 1 : -1; // direction from the box edge into the line
  const px = x + d * 30;
  return [[x, y - 16], [x, y], [x, y + 16]].map(([bx, by]) => ln(px, y, bx, by, C.ink, 3)).join('');
};
const bw = 190, bh = 64;
let body = '';
// top: many to many
body += panel(30, 112, 840, 170);
body += ctext(W / 2, 144, 'Many-to-many (M:M): cannot be stored directly', { size: 19, weight: 700, fill: C.rust });
body += cell(80, 168, bw, bh, 'PUPIL', { size: 22, weight: 700, fill: C.cream, edge: C.olive });
body += cell(W - 80 - bw, 168, bw, bh, 'TEACHER', { size: 22, weight: 700, fill: C.cream, edge: C.olive });
body += ln(80 + bw, 200, W - 80 - bw, 200, C.ink, 3);
body += foot(80 + bw, 200, 'left') + foot(W - 80 - bw, 200, 'right');
body += t(W / 2, 192, 'M:M', { size: 18, weight: 700, anchor: 'middle' });
body += ctext(W / 2, 262, 'A pupil has many teachers; a teacher has many pupils.', { size: 16, fill: C.muted });
// arrow
body += arr(W / 2, 290, W / 2, 330);
body += t(W / 2 + 16, 316, 'resolve with a link table', { size: 17, weight: 700, fill: C.tealDark });
// bottom: two 1:M
body += panel(30, 340, 840, 230, C.tealLight, C.tealDark);
body += ctext(W / 2, 372, 'Two 1:M relationships, with the link table holding both keys', { size: 19, weight: 700, fill: C.tealDark });
const bx1 = 60, bx3 = W - 60 - 170, bx2 = (W - 190) / 2, by = 396;
body += cell(bx1, by, 170, bh, 'PUPIL', { size: 22, weight: 700, fill: C.cream, edge: C.olive });
body += cell(bx2, by, 190, bh, 'LESSON', { size: 22, weight: 700, fill: C.teal, edge: C.tealDark, sw: 3 });
body += cell(bx3, by, 170, bh, 'TEACHER', { size: 22, weight: 700, fill: C.cream, edge: C.olive });
body += ln(bx1 + 170, by + 32, bx2, by + 32) + foot(bx2, by + 32, 'right');
body += ln(bx2 + 190, by + 32, bx3, by + 32) + foot(bx2 + 190, by + 32, 'left');
body += t((bx1 + 170 + bx2) / 2 - 10, by + 22, '1', { size: 17, weight: 700, anchor: 'middle' });
body += t((bx2 + 190 + bx3) / 2 + 10, by + 22, '1', { size: 17, weight: 700, anchor: 'middle' });
body += ctext(W / 2, 506, 'LESSON is the "many" table: it holds a foreign key to each of the two tables.', { size: 17, fill: C.ink });
body += ctext(W / 2, 534, 'The three prongs (crow\'s foot) mark the "many" end of each line.', { size: 16, fill: C.muted });

export const figures = [{
  name: '01-many-to-many-link-table',
  after: '## E-R diagrams and relationships',
  svg: svg(W, 600, 'Resolving a many-to-many relationship', body),
  alt: 'Top: PUPIL and TEACHER joined by a many-to-many line with a crow\'s foot at each end, which cannot be stored directly. Bottom: the relationship is resolved with a link table, LESSON, between them. Each of PUPIL and TEACHER has a one-to-many relationship with LESSON, with the crow\'s foot at the LESSON end, and LESSON holds a foreign key to each.',
  caption: 'A many-to-many relationship between pupils and teachers is resolved with a LESSON link table giving two one-to-many relationships.',
}];
