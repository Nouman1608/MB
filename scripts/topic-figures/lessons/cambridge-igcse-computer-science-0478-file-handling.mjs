import { C, svg, t, arrow } from '../style.mjs';
import { tc, W } from './_cambridge-igcse-cs-helpers.mjs';

export const slug = 'cambridge-igcse-computer-science-0478-file-handling';

let b = '';
const bw = 220, y = 150;
function listBox(x, title, sub, items, fill, edge, hi) {
  let s = `<rect x="${x}" y="${y}" width="${bw}" height="250" rx="14" fill="${fill}" stroke="${edge}" stroke-width="3"/>`;
  s += t(x + bw / 2, y + 34, title, { size: 21, weight: 700, anchor: 'middle' });
  s += t(x + bw / 2, y + 58, sub, { size: 15, anchor: 'middle', fill: C.muted });
  items.forEach((it, i) => {
    const yy = y + 76 + i * 40;
    const h = hi && i === items.length - 1;
    s += `<rect x="${x + 30}" y="${yy}" width="${bw - 60}" height="32" rx="6" fill="${h ? C.mustard : '#ffffff'}" stroke="${C.ink}" stroke-width="2"/>`;
    s += t(x + bw / 2, yy + 23, it, { size: 18, anchor: 'middle', weight: h ? 700 : 400 });
  });
  return s;
}
const xs = [10, 340, 670];
b += listBox(xs[0], 'Names.txt', 'before: 3 items', ['Ali', 'Bea', 'Cai'], '#ffffff', C.tealDark);
b += listBox(xs[1], 'Array Names', 'room for 4 items', ['Names[1]  Ali', 'Names[2]  Bea', 'Names[3]  Cai', 'Names[4]  Dev'], C.tealLight, C.tealDark, true);
b += listBox(xs[2], 'Names.txt', 'after: 4 items', ['Ali', 'Bea', 'Cai', 'Dev'], '#ffffff', C.tealDark);
b += arrow(232, 275, 338, 275, { color: C.tealDark, marker: 'ahT' });
b += arrow(562, 275, 668, 275, { color: C.rust, marker: 'ahR' });
b += tc(285, 238, ['READ'], { size: 17, weight: 700, fill: C.tealDark });
b += tc(285, 305, ['loop runs', '3 times'], { size: 14, fill: C.muted }, 17);
b += tc(615, 238, ['WRITE'], { size: 17, weight: 700, fill: C.rust });
b += tc(615, 305, ['loop runs', '4 times'], { size: 14, fill: C.muted }, 17);
b += tc(450, 440, ['Names[4] ← "Dev" is added to the array between the two loops.'], { size: 18, weight: 700 });
b += tc(450, 480, ['WRITE mode erases the old contents of the file,'], { size: 17, fill: C.muted });
b += tc(450, 504, ['so every item is written back, including the new one.'], { size: 17, fill: C.muted });

export const figures = [{
  name: '01-update-a-file',
  after: '## Updating a file safely',
  svg: svg(W, 540, 'Adding an item without losing data', b, 'Read the file into an array, add the item, write everything back'),
  alt: 'Three stages. The file Names.txt holds Ali, Bea and Cai. It is opened in READ mode and a loop of 3 reads copies the items into the array Names, which has room for four. The item Dev is added as Names[4]. The file is then opened in WRITE mode and a loop of 4 writes all four items back, so Names.txt holds Ali, Bea, Cai and Dev.',
  caption: 'Because WRITE mode erases the old contents, read the data into an array, add the new item, then write every item back.',
}];
