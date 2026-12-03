import { C, svg, t, path } from '../style.mjs';
import { box, W } from './_cambridge-igcse-cs-helpers.mjs';

export const slug = 'cambridge-igcse-computer-science-0478-data-storage';

let b = '';
b += box(320, 130, 260, 56, ['Computer storage'], { fill: C.cream, edge: C.olive, size: 22, head: false });
b += box(30, 250, 350, 80, [['Primary storage', {}], ['directly accessed by the CPU', { size: 15 }]], { fill: C.tealLight, edge: C.tealDark, size: 21 });
b += box(400, 250, 470, 80, [['Secondary storage', {}], ['not directly accessed by the CPU;', { size: 15 }], ['needed for more permanent storage', { size: 15 }]], { fill: '#f6d9cc', edge: C.rust, size: 21, lh: 21 });
b += path('M450 188 V218 H205 V248', { w: 3, extra: 'marker-end="url(#ah)"' });
b += path('M450 188 V218 H635 V248', { w: 3, extra: 'marker-end="url(#ah)"' });
const leaf = (x, y, w, lines, fill, edge) => box(x, y, w, 100, lines, { fill, edge, size: 20, lh: 24 });
// primary leaves
b += path('M205 332 V362 H105 V382', { w: 2.5, extra: 'marker-end="url(#ah)"' });
b += path('M205 332 V362 H305 V382', { w: 2.5, extra: 'marker-end="url(#ah)"' });
b += leaf(30, 384, 150, [['RAM', {}], ['volatile', { size: 16 }], ['read and write', { size: 16 }]], '#ffffff', C.tealDark);
b += leaf(230, 384, 150, [['ROM', {}], ['non-volatile', { size: 16 }], ['read only', { size: 16 }]], '#ffffff', C.tealDark);
// secondary leaves
[['Magnetic', 'HDD'], ['Optical', 'CD, DVD,|Blu-ray'], ['Solid-state', 'SSD, SD card,|USB drive']].forEach(([k, e], i) => {
  const x = 400 + i * 160, cx = x + 75;
  b += path(`M635 332 V362 H${cx} V382`, { w: 2.5, extra: 'marker-end="url(#ah)"' });
  const ex = e.split('|').map((s) => [s, { size: 16 }]);
  b += leaf(x, 384, 150, [[k, {}], ...ex], '#ffffff', C.rust);
});
b += t(450, 540, 'Primary: RAM and ROM.   Secondary: HDD, CD, DVD, Blu-ray, SSD, SD card, USB drive.', { size: 16, fill: C.muted, anchor: 'middle' });

export const figures = [{
  name: '01-primary-secondary',
  after: '## Secondary storage',
  svg: svg(W, 580, 'Primary and secondary storage', b, 'Is it directly accessed by the CPU?'),
  alt: 'A tree diagram of computer storage. Primary storage is directly accessed by the CPU and contains RAM, which is volatile and read and write, and ROM, which is non-volatile and read only. Secondary storage is not directly accessed by the CPU and is used for more permanent storage: magnetic (HDD), optical (CD, DVD, Blu-ray) and solid-state (SSD, SD card, USB drive).',
  caption: 'Primary storage is directly accessed by the CPU; secondary storage is needed for more permanent storage.',
}];
