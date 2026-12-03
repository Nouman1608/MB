import { C, svg, t } from '../style.mjs';
import { tm, tc, W } from './_cambridge-igcse-cs-helpers.mjs';

export const slug = 'cambridge-igcse-computer-science-0478-network-hardware';

const pairs = ['A4', '5B', '7C', '01', '9D', '2F'];
let b = '';
const x0 = 60, pw = 105, g = 24;
pairs.forEach((p, i) => {
  const x = x0 + i * (pw + g);
  const first = i < 3;
  b += `<rect x="${x}" y="190" width="${pw}" height="74" rx="12" fill="${first ? C.cream : C.tealLight}" stroke="${first ? C.olive : C.tealDark}" stroke-width="3"/>`;
  b += tm(x + pw / 2, 240, p, { size: 36, anchor: 'middle', weight: 700 });
  if (i < 5) b += tm(x + pw + g / 2, 240, ':', { size: 30, anchor: 'middle' });
});
const e1 = x0 + 3 * pw + 2 * g, e2 = x0 + 6 * pw + 5 * g;
const brace = (xa, xb, col, label, sub) =>
  `<path d="M${xa} 286 V300 H${xb} V286" fill="none" stroke="${col}" stroke-width="3"/>` +
  tc((xa + xb) / 2, 332, [[label, { weight: 700, size: 21 }], [sub, { size: 17, fill: C.muted }]], { fill: col }, 26);
b += brace(x0, e1, C.olive, 'Manufacturer code', 'first 6 hex digits');
b += brace(x0 + 3 * (pw + g), e2, C.tealDark, 'Serial code', 'last 6 hex digits');
b += tc(450, 150, ['MAC address (hexadecimal)'], { size: 20, weight: 700, fill: C.muted });
b += `<rect x="130" y="420" width="640" height="130" rx="14" fill="#ffffff" stroke="${C.panelEdge}" stroke-width="2.5"/>`;
b += tc(450, 462, [['12 hex digits × 4 bits = 48 bits', { size: 26, weight: 700 }]], {});
b += tc(450, 500, ['A MAC address identifies the NIC, the hardware.'], { size: 18, fill: C.muted });
b += tc(450, 528, ['It is set by the manufacturer and is normally fixed.'], { size: 18, fill: C.muted });

export const figures = [{
  name: '01-mac-address',
  after: '## The MAC address',
  svg: svg(W, 580, 'Anatomy of a MAC address', b, 'Example: A4:5B:7C:01:9D:2F'),
  alt: 'The MAC address A4:5B:7C:01:9D:2F split into six pairs of hex digits. The first six hex digits, A4:5B:7C, are the manufacturer code. The last six, 01:9D:2F, are the serial code. Twelve hex digits times 4 bits each makes 48 bits.',
  caption: 'A MAC address: a manufacturer code followed by a serial code, 12 hex digits or 48 bits in all.',
}];
