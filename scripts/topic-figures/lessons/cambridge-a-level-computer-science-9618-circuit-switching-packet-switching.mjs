// Circuit switching phases against packet switching steps (revision notes).
import { C, svg, t, panel } from '../style.mjs';
import { W, cell, arr, ctext } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-circuit-switching-packet-switching';

const left = [
  ['1. Establish the', 'circuit: reserve', 'the whole path'],
  ['2. Transfer data', 'along the reserved', 'path'],
  ['3. Release the', 'circuit (disconnect)'],
];
const right = [
  ['1. Split the message into packets'],
  ['2. Add a header to each:', 'source IP, destination IP, sequence number, hop limit, checksum'],
  ['3. Send each packet independently onto the network'],
  ['4. At each router: read the destination IP, consult the routing', 'table, reduce the hop limit, forward to the next hop'],
  ['5. Packets may take different routes and arrive out of order;', 'some may be lost'],
  ['6. At the destination: check, reorder by sequence number,', 'request missing packets again, reassemble the message'],
];
let body = '';
body += panel(30, 112, 230, 590, C.tealLight, C.tealDark);
body += ctext(145, 150, 'Circuit switching', { size: 21, weight: 700, fill: C.tealDark });
left.forEach((lines, i) => {
  const y = 180 + i * 140;
  body += cell(46, y, 198, 104, lines, { size: 16, weight: 700, fill: '#ffffff' });
  if (i < 2) body += arr(145, y + 106, 145, y + 138);
});
body += ctext(145, 640, ['Reserve first,', 'then send'], { size: 17, weight: 700, fill: C.tealDark });
body += panel(280, 112, 590, 590, '#ffffff', C.rust);
body += ctext(575, 150, 'Packet switching', { size: 21, weight: 700, fill: C.rust });
right.forEach((lines, i) => {
  const y = 176 + i * 78;
  body += cell(296, y, 558, 64, lines, { size: 15, fill: C.cream });
});
body += ctext(575, 672, 'Split first, send each piece separately', { size: 17, weight: 700, fill: C.rust });

export const figures = [{
  name: '01-circuit-versus-packet',
  after: '## Comparing the two in one sentence each',
  svg: svg(W, 730, 'Circuit switching and packet switching', body),
  alt: 'Two columns. Circuit switching: establish the circuit by reserving the whole path, transfer data along it, then release it. Packet switching: split the message into packets, add a header to each, send each packet independently, each router reads the destination IP and forwards using its routing table, packets may arrive out of order, and the destination checks, reorders, re-requests missing packets and reassembles the message.',
  caption: 'Circuit switching reserves a path first; packet switching splits the message and sends each packet separately.',
}];
