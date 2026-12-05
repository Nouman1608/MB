// Layers of a computer system (notes: "Layers of a computer system").
import { C, svg, t } from '../style.mjs';
import { W, cell, arr, ctext } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-hardware-and-software';
const layers = [
  ['Users', 'People who run programs', '#ffffff', C.ink, ''],
  ['Application software', 'Word processor, browser, games', C.tealLight, C.tealDark, 'Software'],
  ['System software', 'Operating system, utilities, libraries, translators', C.tealLight, C.tealDark, 'Software'],
  ['Hardware', 'Processor, memory, storage, input and output devices', C.cream, C.olive, 'Hardware'],
];
let b = '';
layers.forEach(([name, desc, fill, edge, kind], i) => {
  const y = 130 + i * 110;
  b += cell(130, y, 640, 76, '', { fill, edge, sw: 3 });
  b += t(150, y + 32, name, { size: 22, weight: 700 });
  b += t(150, y + 60, desc, { size: 18, fill: C.muted });
  if (kind) b += t(750, y + 44, kind, { size: 20, weight: 700, anchor: 'end', fill: edge });
  if (i < 3) b += arr(450, y + 78, 450, y + 108, { color: C.ink });
});
b += t(466, 130 + 2 * 110 + 98, 'each layer uses the services of the layer below', { size: 16, fill: C.muted });
b += ctext(450, 130 + 3 * 110 + 128, 'A user never deals with the hardware directly: the application asks the operating system,', { size: 18, fill: C.muted });
b += ctext(450, 130 + 3 * 110 + 154, 'and the operating system controls the hardware.', { size: 18, fill: C.muted });
b += `<rect x="130" y="${130 + 3 * 110 + 190}" width="24" height="24" fill="${C.tealLight}" stroke="${C.tealDark}" stroke-width="2"/>` + t(164, 130 + 3 * 110 + 209, 'software layers', { size: 17 });
b += `<rect x="350" y="${130 + 3 * 110 + 190}" width="24" height="24" fill="${C.cream}" stroke="${C.olive}" stroke-width="2"/>` + t(384, 130 + 3 * 110 + 209, 'hardware layer', { size: 17 });
b += `<rect x="560" y="${130 + 3 * 110 + 190}" width="24" height="24" fill="#ffffff" stroke="${C.ink}" stroke-width="2"/>` + t(594, 130 + 3 * 110 + 209, 'people (neither)', { size: 17 });
export const figures = [{
  name: '01-system-layers',
  after: '## Layers of a computer system',
  svg: svg(W, 130 + 3 * 110 + 240, 'Layers of a computer system', b),
  alt: 'Four layers from top to bottom: users, who run programs; application software such as a word processor, browser and games; system software such as the operating system, utilities, libraries and translators; and hardware, the processor, memory, storage, input and output devices. Each layer uses the services of the layer below.',
  caption: 'Users run application software, which relies on system software, which controls the hardware at the bottom.',
}];
