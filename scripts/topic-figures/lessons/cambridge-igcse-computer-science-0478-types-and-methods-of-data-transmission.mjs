import { C, svg, t } from '../style.mjs';
import { box, tc, W } from './_cambridge-igcse-cs-helpers.mjs';

export const slug = 'cambridge-igcse-computer-science-0478-types-and-methods-of-data-transmission';

let b = '';
const parts = [
  { x: 30, w: 270, name: 'Header', fill: C.cream, edge: C.olive, lines: ['Destination address', 'Packet number', "Originator's address"], why: ['So routers know where to send it,', 'the receiver can put packets in', 'order, and knows where it came from'] },
  { x: 320, w: 270, name: 'Payload', fill: C.tealLight, edge: C.tealDark, lines: ['The actual data', 'A part of the file', 'or message'], why: ['This is the content itself'] },
  { x: 610, w: 260, name: 'Trailer', fill: '#f6d9cc', edge: C.rust, lines: ['Marks the end', 'of the packet', 'May hold error-checking data'], why: ['So the receiver knows the packet', 'is complete and can check it'] },
];
parts.forEach((p) => {
  b += box(p.x, 140, p.w, 40, [p.name], { fill: p.edge, edge: p.edge, size: 22, color: '#ffffff', head: false, rx: 8 });
  b += `<rect x="${p.x}" y="180" width="${p.w}" height="130" fill="${p.fill}" stroke="${p.edge}" stroke-width="3"/>`;
  p.lines.forEach((l, i) => { b += t(p.x + p.w / 2, 220 + i * 34, l, { size: 17, anchor: 'middle', weight: i === 0 && p.name !== 'Payload' ? 400 : 400 }); });
  b += tc(p.x + p.w / 2, 356, ['Why:', ...p.why], { size: 15, fill: C.muted }, 21);
});
b += tc(450, 500, [['Data is broken down into packets before it is sent.', { weight: 700, size: 20 }]], {});
b += tc(450, 534, ['Only a lost or damaged packet needs resending, not the whole file.'], { size: 18, fill: C.muted });

export const figures = [{
  name: '01-packet-structure',
  after: '## Packets',
  svg: svg(W, 570, 'The structure of a packet', b, 'Header, payload and trailer'),
  alt: 'A packet is drawn as three blocks. The header holds the destination address, the packet number and the originator\'s address. The payload is the actual data, a part of the file or message. The trailer marks the end of the packet and may hold error-checking data. Data is broken down into packets so that only a lost or damaged packet needs resending.',
  caption: 'A packet has a header, a payload and a trailer.',
}];
