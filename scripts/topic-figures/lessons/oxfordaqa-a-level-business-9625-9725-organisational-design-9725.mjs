import { C, svg } from '../style.mjs';
import { tx, rect, line, para } from './_o-level-commerce-rg-helpers.mjs';

export const slug = 'oxfordaqa-a-level-business-9625-9725-organisational-design-9725';
export const figures = [];

{
  let b = '';
  const node = (x, y, col) => `<circle cx="${x}" cy="${y}" r="9" fill="${col}" stroke="${C.ink}" stroke-width="2.5"/>`;
  b += rect(30, 110, 410, 410, { fill: C.panel, edge: C.tealDark });
  b += rect(460, 110, 410, 410, { fill: C.panel, edge: C.olive });
  b += tx(235, 148, 'Tall structure', { size: 24, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += tx(235, 172, 'many levels, narrow spans', { size: 16, anchor: 'middle', fill: C.muted });
  b += tx(665, 148, 'Flat structure', { size: 24, weight: 700, anchor: 'middle', fill: C.olive });
  b += tx(665, 172, 'few levels, wide spans', { size: 16, anchor: 'middle', fill: C.muted });
  // tall tree
  const ys = [205, 250, 295, 340];
  const l4 = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => 81 + 44 * i);
  const l3 = [0, 1, 2, 3].map((i) => (l4[2 * i] + l4[2 * i + 1]) / 2);
  const l2 = [0, 1].map((i) => (l3[2 * i] + l3[2 * i + 1]) / 2);
  const l1 = (l2[0] + l2[1]) / 2;
  l2.forEach((x, i) => { b += line(l1, ys[0], x, ys[1], { w: 2 }); });
  l3.forEach((x, i) => { b += line(l2[Math.floor(i / 2)], ys[1], x, ys[2], { w: 2 }); });
  l4.forEach((x, i) => { b += line(l3[Math.floor(i / 2)], ys[2], x, ys[3], { w: 2 }); });
  b += node(l1, ys[0], C.mustard);
  l2.forEach((x) => (b += node(x, ys[1], C.teal)));
  l3.forEach((x) => (b += node(x, ys[2], C.teal)));
  l4.forEach((x) => (b += node(x, ys[3], C.tealLight)));
  // flat tree
  const f2 = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => 511 + 44 * i);
  const fl1 = 665;
  f2.forEach((x) => (b += line(fl1, 205, x, 340, { w: 2 })));
  b += node(fl1, 205, C.mustard);
  f2.forEach((x) => (b += node(x, 340, C.cream)));
  // bullets
  const tall = ['Plus: close supervision, many promotion steps', 'Minus: slow communication, high management costs'];
  const flat = ['Plus: fast communication, lower costs, more responsibility', 'Minus: overloaded managers, fewer promotion steps'];
  [[tall, 50, C.tealDark], [flat, 480, C.olive]].forEach(([ls, x]) => {
    let y = 392;
    ls.forEach((l, k) => {
      const p = para(x, y, l, 370, { size: 17, weight: 600, fill: k === 0 ? C.tealDark : C.rust });
      b += p;
      y += 26 * Math.ceil(l.length / 40) + 14;
    });
  });
  b += rect(30, 540, 840, 54, { fill: C.mustard, edge: C.ink });
  b += tx(450, 574, 'Neither is automatically better: it depends on staff skills and the work.', { size: 19, weight: 700, anchor: 'middle' });
  figures.push({
    name: '01-tall-vs-flat',
    svg: svg(900, 620, 'Tall versus flat structures', b),
    alt: 'Two organisation charts side by side. The tall structure has four levels and each manager has a narrow span of two. It gives close supervision and many promotion steps, but slow communication and high management costs. The flat structure has two levels and a wide span of eight. It gives fast communication, lower costs and more responsibility, but overloaded managers and fewer promotion steps.',
    caption: 'A tall structure has many levels and narrow spans; a flat structure has few levels and wide spans. Each has trade-offs.',
    after: '## Tall versus flat',
  });
}
