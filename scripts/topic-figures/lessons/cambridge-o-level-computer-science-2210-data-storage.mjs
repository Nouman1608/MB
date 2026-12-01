import { C, svg, panel, tx, pill, rect, dline, textPanel } from './_o-level-cs-2210-helpers.mjs';

export const slug = 'cambridge-o-level-computer-science-2210-data-storage';
export const figures = [];

{
  let b = '';
  b += panel(30, 120, 310, 220, '#ffffff', C.ink);
  b += tx(185, 152, 'RAM (primary storage)', { size: 19, weight: 700, anchor: 'middle' });
  b += tx(185, 176, 'full', { size: 17, anchor: 'middle', fill: C.rust, weight: 700 });
  for (let i = 0; i < 6; i++) b += pill(50 + (i % 3) * 95, 195 + Math.floor(i / 3) * 65, 85, 52, ['page'], { fill: C.cream, edge: C.olive, size: 16, rx: 6 });
  b += panel(560, 120, 310, 220, '#ffffff', C.ink);
  b += tx(715, 152, 'Virtual memory', { size: 19, weight: 700, anchor: 'middle' });
  b += tx(715, 176, 'an area of secondary storage', { size: 16, anchor: 'middle', fill: C.muted });
  for (let i = 0; i < 6; i++) b += pill(580 + (i % 3) * 95, 195 + Math.floor(i / 3) * 65, 85, 52, ['page'], { fill: C.tealLight, edge: C.tealDark, size: 16, rx: 6 });
  b += dline(340, 205, 558, 205, { color: C.rust, marker: 'ahR' });
  b += tx(449, 190, 'pages not in use move out', { size: 16, weight: 700, anchor: 'middle', fill: C.rust });
  b += dline(558, 280, 340, 280, { color: C.tealDark, marker: 'ahT' });
  b += tx(449, 265, 'needed pages move in', { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark });
  const p = textPanel(30, 365, 840, [
    ['Why needed: more or larger programs can run than physical RAM allows, so programs do not crash or refuse to open.', { weight: 600 }],
    'Drawback: secondary storage is much slower than RAM, so heavy swapping slows the computer down.',
    'Real fix: add more RAM.',
  ], { size: 17, gap: 6 });
  b += p.svg;
  figures.push({
    name: '01-virtual-memory',
    svg: svg(900, 365 + p.height + 30, 'Virtual memory', b),
    alt: 'Two boxes. RAM is full of pages. Virtual memory is an area of secondary storage that also holds pages. Pages not in use move out of RAM into virtual memory, and needed pages move back into RAM. It lets more programs run than RAM allows but is slower than RAM.',
    caption: 'When RAM is full, the operating system swaps pages between RAM and virtual memory on secondary storage.',
    after: '## Virtual memory',
  });
}
