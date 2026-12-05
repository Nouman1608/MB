// Software layers (revision notes 4.6.1).
import { C, svg, t, ctext, arr, W, box } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-hardware-and-software';
export const keys = ['Application', 'Library', 'Operating system', 'Hardware'];

const layers = [
  ['Application', 'Word processor', '#d6dff0'],
  ['Library', 'Printing or graphics routines', C.cream],
  ['Operating system', 'Windows, Linux, macOS', C.tealLight],
  ['Hardware', 'Processor, memory, disk, screen', '#efdfd2'],
];
let b = '';
layers.forEach(([n, ex, fill], i) => {
  const y = 130 + i * 110;
  b += box(180, y, 540, 80, n, [ex], { fill, size: 21 });
  if (i < 3) b += arr(450, y + 82, 450, y + 108, { w: 3 });
});
b += ctext(450, 600, 'Each layer needs to know only about the layer below it', { size: 20, weight: 700, fill: C.tealDark });
b += ctext(450, 630, 'Replacing the printer changes the driver but not the word processor', { size: 18, fill: C.muted });
export const figures = [{
  name: '01-software-layers',
  after: '## Classification of software',
  svg: svg(W, 660, 'Layers from application to hardware', b),
  alt: 'Four stacked layers with arrows pointing down. Application, for example a word processor. Library, for example printing or graphics routines. Operating system, for example Windows, Linux or macOS. Hardware: processor, memory, disk, screen. Each layer needs to know only about the layer below it.',
  caption: 'Application, library, operating system and hardware layers: each layer needs to know only about the layer below it.',
}];
