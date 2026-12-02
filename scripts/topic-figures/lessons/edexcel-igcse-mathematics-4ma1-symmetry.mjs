// Edexcel IGCSE Mathematics A (4MA1) 4.3: lines of symmetry and order of rotation for four shapes in the notes' table.
import { assert, C, svg, t, line, poly, dash, panel, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-symmetry';

const sh = (cx, cy, pts) => pts.map(([x, y]) => [cx + x, cy + y]);
const mirror = (a, b, c = C.rust) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="3.5" stroke-dasharray="9 6"/>`;
const centre = (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`;
// shapes in local coordinates, centred on (0, 0)
const rectP = [[-75, -45], [75, -45], [75, 45], [-75, 45]];
const rhomP = [[-80, 0], [0, -55], [80, 0], [0, 55]];
const paraP = [[-85, 40], [45, 40], [85, -40], [-45, -40]];
const kiteP = [[0, -75], [55, -15], [0, 70], [-55, -15]];
// check the counts claimed in the notes by reflecting the vertices
const key = (p) => p.map(([x, y]) => `${Math.round(x)},${Math.round(y)}`).sort().join(';');
const reflectV = (p) => p.map(([x, y]) => [x, -y]), reflectH = (p) => p.map(([x, y]) => [-x, y]), half = (p) => p.map(([x, y]) => [-x, -y]);
assert.equal(key(rectP), key(reflectV(rectP))); assert.equal(key(rectP), key(reflectH(rectP)));
assert.equal(key(rhomP), key(reflectV(rhomP))); assert.equal(key(rhomP), key(reflectH(rhomP)));
assert.notEqual(key(paraP), key(reflectV(paraP))); assert.notEqual(key(paraP), key(reflectH(paraP))); assert.equal(key(paraP), key(half(paraP)));
assert.equal(key(kiteP), key(reflectH(kiteP))); assert.notEqual(key(kiteP), key(reflectV(kiteP))); assert.notEqual(key(kiteP), key(half(kiteP)));
const o = [];
const cards = [
  { x: 20, name: 'Rectangle', lines: 2, order: 2, note: 'lines join midpoints of opposite sides', pts: rectP },
  { x: 237, name: 'Rhombus', lines: 2, order: 2, note: 'lines are the two diagonals', pts: rhomP },
  { x: 454, name: 'Parallelogram', lines: 0, order: 2, note: 'no lines; centre is where the diagonals cross', pts: paraP },
  { x: 671, name: 'Kite', lines: 1, order: 1, note: 'one diagonal only', pts: kiteP },
];
cards.forEach((c) => {
  o.push(panel(c.x, 120, 209, 400));
  o.push(t(c.x + 104, 156, c.name, { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const cx = c.x + 104, cy = 275;
  o.push(poly(sh(cx, cy, c.pts), C.tealLight, C.ink, 4));
  if (c.name === 'Rectangle') { o.push(mirror([cx, cy - 66], [cx, cy + 66]), mirror([cx - 95, cy], [cx + 95, cy])); }
  if (c.name === 'Rhombus') { o.push(mirror([cx - 96, cy], [cx + 96, cy]), mirror([cx, cy - 72], [cx, cy + 72])); }
  if (c.name === 'Kite') o.push(mirror([cx, cy - 92], [cx, cy + 88]));
  if (c.order > 1) o.push(centre(cx, cy));
  o.push(t(c.x + 104, 410, 'Lines of symmetry: ' + c.lines, { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(c.x + 104, 440, 'Order of rotation: ' + c.order, { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const words = c.note.split(' '); let l1 = '', l2 = '';
  words.forEach((w) => { if ((l1 + ' ' + w).length <= 24 && !l2) l1 = (l1 + ' ' + w).trim(); else l2 = (l2 + ' ' + w).trim(); });
  o.push(t(c.x + 104, 476, l1, { size: 14, anchor: 'middle', fill: C.muted }));
  if (l2) o.push(t(c.x + 104, 496, l2, { size: 14, anchor: 'middle', fill: C.muted }));
});
o.push(`<line x1="250" y1="552" x2="290" y2="552" stroke="${C.rust}" stroke-width="3.5" stroke-dasharray="9 6"/>`, t(300, 558, 'line of symmetry', { size: 16 }));
o.push(`<circle cx="500" cy="552" r="7" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`, t(516, 558, 'centre of rotation', { size: 16 }));
export const figures = [fig('01-lines-and-order', '## The standard shapes',
  svg(W, 590, 'Lines of symmetry and order of rotation', o.join('\n')),
  'Four shapes with their symmetry. A rectangle has 2 lines of symmetry through the midpoints of opposite sides and rotational order 2. A rhombus has 2 lines of symmetry along its diagonals and order 2. A parallelogram has no lines of symmetry and order 2. A kite has 1 line of symmetry along one diagonal and order 1.',
  'Rectangle: 2 lines, order 2. Rhombus: 2 lines, order 2. Parallelogram: 0 lines, order 2. Kite: 1 line, order 1.')];
