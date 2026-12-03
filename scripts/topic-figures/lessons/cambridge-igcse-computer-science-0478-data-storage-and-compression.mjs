import { C, svg, t, arrow, path } from '../style.mjs';
import { box, W } from './_cambridge-igcse-cs-helpers.mjs';

export const slug = 'cambridge-igcse-computer-science-0478-data-storage-and-compression';

const r1 = [['nibble', '4 bits'], ['byte', '8 bits'], ['KiB', '1024 bytes'], ['MiB', '1024 KiB']];
const r2 = [['GiB', '1024 MiB'], ['TiB', '1024 GiB'], ['PiB', '1024 TiB'], ['EiB', '1024 PiB']];
const bw = 180, g = 40, x0 = 30;
let b = '';
const draw = (r, y, fill) => r.forEach(([n, d], i) => {
  const x = x0 + i * (bw + g);
  b += box(x, y, bw, 84, [[n, { size: 26 }], [d, { size: 19, weight: 400 }]], { fill, edge: C.tealDark });
  if (i < r.length - 1) b += arrow(x + bw + 2, y + 42, x + bw + g - 2, y + 42, { w: 3 });
});
draw(r1, 150, C.tealLight);
draw(r2, 320, C.cream);
// elbow from end of row 1 to start of row 2
b += path(`M${x0 + 3 * (bw + g) + bw / 2} 236 V278 H${x0 + bw / 2} V316`, { stroke: C.ink, w: 3, extra: 'marker-end="url(#ah)"' });
b += t(x0 + 6, 138, 'smaller', { size: 16, fill: C.muted });
b += t(W - 30, 138, 'larger', { size: 16, fill: C.muted, anchor: 'end' });
b += box(60, 450, 780, 120, [
  ['Moving between units', { size: 20 }],
  ['Up one unit: divide by 1024.   Down one unit: multiply by 1024.', { size: 19, weight: 400 }],
  ['Bits to bytes: divide by 8.   Bytes to bits: multiply by 8.', { size: 19, weight: 400 }],
], { fill: '#ffffff', edge: C.panelEdge, lh: 32 });

export const figures = [{
  name: '01-storage-units',
  after: '## Measuring storage',
  svg: svg(W, 610, 'Units of storage', b, 'Each step up is a multiple of 1024'),
  alt: 'Storage units in order: nibble equals 4 bits, byte equals 8 bits, KiB equals 1024 bytes, MiB equals 1024 KiB, GiB equals 1024 MiB, TiB equals 1024 GiB, PiB equals 1024 TiB and EiB equals 1024 PiB. Going up one unit divides by 1024, going down multiplies by 1024, and bits to bytes divides by 8.',
  caption: 'Storage units: each step from KiB upwards is 1024 times the one before.',
}];
