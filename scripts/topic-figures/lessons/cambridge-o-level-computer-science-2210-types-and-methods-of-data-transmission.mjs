import { C, svg, tx, pill, dline, line, rect, panel, textPanel } from './_o-level-cs-2210-helpers.mjs';

export const slug = 'cambridge-o-level-computer-science-2210-types-and-methods-of-data-transmission';
export const figures = [];

{
  // Figure 1: packet structure
  let b = '';
  b += rect(40, 130, 470, 120, { fill: C.cream, edge: C.olive, rx: 10 });
  b += tx(275, 160, 'Packet header', { size: 21, weight: 700, anchor: 'middle' });
  const hs = ['Destination address', 'Packet number', 'Originator\'s address'];
  hs.forEach((h, i) => { b += pill(55 + i * 150, 178, 140, 56, h === 'Destination address' ? ['Destination', 'address'] : h === 'Packet number' ? ['Packet', 'number'] : ['Originator\'s', 'address'], { fill: '#ffffff', edge: C.olive, size: 16, rx: 8, sw: 2 }); });
  b += pill(510, 130, 200, 120, ['Payload', 'the actual data'], { fill: C.tealLight, edge: C.tealDark, size: 19, rx: 0 });
  b += pill(710, 130, 150, 120, ['Trailer', 'marks the end'], { fill: '#f3d9c8', edge: C.rust, size: 18, rx: 0 });
  const rs = [
    ['Destination address', 'routers can forward the packet to the right place'],
    ['Packet number', 'the receiver can put the packets back in order'],
    ['Originator\'s address', 'the receiver knows who sent it and where to reply or ask for a resend'],
  ];
  rs.forEach(([a, r], i) => {
    b += tx(40, 305 + i * 36, a, { size: 18, weight: 700 });
    b += tx(255, 305 + i * 36, r, { size: 17 });
  });
  b += tx(40, 425, 'The trailer can also hold error-checking data.', { size: 17, fill: C.muted });
  figures.push({
    name: '01-packet-structure',
    svg: svg(900, 455, 'The structure of a packet', b),
    alt: 'A packet drawn as a header, a payload and a trailer. The header holds the destination address, the packet number and the originator\'s address. The payload is the actual data. The trailer marks the end and can hold error-checking data. The destination address lets routers forward the packet, the packet number lets the receiver reorder packets, and the originator\'s address tells the receiver who sent it.',
    caption: 'A packet has a header (destination address, packet number, originator\'s address), a payload and a trailer.',
    after: '## The structure of a packet',
  });
}
{
  // Figure 2: packet switching
  let b = '';
  b += pill(30, 215, 130, 110, ['Sender', 'data split', 'into packets'], { fill: C.cream, edge: C.olive, size: 16 });
  b += pill(740, 215, 130, 110, ['Receiver', 'reorders', 'by number'], { fill: C.tealLight, edge: C.tealDark, size: 16 });
  const routes = [[170, 'Route A'], [270, 'Route B'], [370, 'Route C']];
  routes.forEach(([y, name], i) => {
    b += line(160, 270, 300, y + 25, C.muted, 3);
    b += pill(300, y, 90, 50, ['Router'], { fill: '#ffffff', edge: C.ink, size: 16 });
    b += line(390, y + 25, 540, y + 25, C.muted, 3);
    b += pill(540, y, 90, 50, ['Router'], { fill: '#ffffff', edge: C.ink, size: 16 });
    b += line(630, y + 25, 740, 270, C.muted, 3);
  });
  b += tx(450, 150, 'Each packet may take a different route, controlled by routers', { size: 18, anchor: 'middle', weight: 700 });
  b += tx(450, 455, 'Packets may arrive out of order. When the last packet has arrived, they are reordered using their packet numbers.', { size: 16, anchor: 'middle', fill: C.muted });
  figures.push({
    name: '02-packet-switching',
    svg: svg(900, 490, 'Packet switching', b),
    alt: 'A sender splits data into packets. Three possible routes, each through routers, lead to the receiver. Each packet may take a different route controlled by routers, packets may arrive out of order, and when the last packet arrives the receiver reorders them using their packet numbers.',
    caption: 'In packet switching, packets travel by different routes and are reordered at the destination.',
    after: '## Packet switching',
  });
}
