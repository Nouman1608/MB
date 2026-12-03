import { C, svg, tx, pill, rect, line, panel, textPanel } from './_o-level-cs-2210-helpers.mjs';

export const slug = 'cambridge-o-level-computer-science-2210-network-hardware';
export const figures = [];

{
  let b = '';
  const pairs = ['00', '1A', '2B', '3C', '4D', '5E'];
  const pw = 110, gap = 14, x0 = 90, y = 130, h = 70;
  pairs.forEach((p, i) => {
    const x = x0 + i * (pw + gap) + (i >= 3 ? 20 : 0);
    b += rect(x, y, pw, h, { fill: i < 3 ? C.cream : C.tealLight, edge: i < 3 ? C.olive : C.tealDark, rx: 10 });
    b += tx(x + pw / 2, y + 47, p, { size: 34, weight: 700, anchor: 'middle' });
  });
  const lx1 = x0, rx1 = x0 + 3 * pw + 2 * gap, lx2 = x0 + 3 * (pw + gap) + 20, rx2 = lx2 + 3 * pw + 2 * gap;
  b += line(lx1, 222, rx1, 222, C.olive, 4);
  b += line(lx2, 222, rx2, 222, C.tealDark, 4);
  b += tx((lx1 + rx1) / 2, 252, 'Manufacturer code', { size: 19, weight: 700, anchor: 'middle', fill: C.olive });
  b += tx((lx2 + rx2) / 2, 252, 'Serial code', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += tx(450, 292, 'six pairs = 12 hexadecimal digits;  each hex digit = 4 bits;  12 × 4 = 48 bits', { size: 18, anchor: 'middle', weight: 600 });
  // MAC vs IP
  b += panel(40, 325, 400, 150, '#ffffff', C.olive);
  b += tx(240, 358, 'MAC address', { size: 21, weight: 700, anchor: 'middle', fill: C.olive });
  b += tx(60, 392, 'Given by the manufacturer, at manufacture', { size: 16 });
  b += tx(60, 420, 'Does not normally change', { size: 16 });
  b += tx(60, 448, 'Identifies the device', { size: 16, weight: 700 });
  b += panel(460, 325, 400, 150, '#ffffff', C.tealDark);
  b += tx(660, 358, 'IP address', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += tx(480, 392, 'Given by the network, when the device connects', { size: 16 });
  b += tx(480, 420, 'Can change, if it is dynamic', { size: 16 });
  b += tx(480, 448, 'Identifies where the device is on the network', { size: 16, weight: 700 });
  figures.push({
    name: '01-mac-address-structure',
    svg: svg(900, 505, 'The structure of a MAC address', b, 'Example: 00:1A:2B:3C:4D:5E'),
    alt: 'The MAC address 00:1A:2B:3C:4D:5E drawn as six pairs of hexadecimal digits. The first three pairs are the manufacturer code and the last three are the serial code. Twelve hex digits of four bits each make 48 bits. A comparison says a MAC address is given by the manufacturer at manufacture and identifies the device, while an IP address is given by the network when the device connects and identifies where the device is.',
    caption: 'A MAC address is 12 hex digits (48 bits): manufacturer code, then serial code.',
    after: '## MAC addresses',
  });
}
