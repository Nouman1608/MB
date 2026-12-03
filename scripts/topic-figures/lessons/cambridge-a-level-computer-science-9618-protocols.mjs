// Encapsulation down the TCP/IP stack (revision notes, "TCP/IP layers").
import { C, svg, t, panel } from '../style.mjs';
import { W, cell, arr, ctext } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-protocols';

const layers = [
  ['Application layer', 'application data', []],
  ['Transport layer', 'unit: segment', [['Port numbers', 'and sequence', 'numbers']]],
  ['Internet layer', 'unit: packet', [['Source and', 'destination', 'IP addresses'], ['Port numbers', 'and sequence', 'numbers']]],
  ['Link layer', 'unit: frame', [['Hardware (MAC)', 'addresses'], ['Source and', 'destination', 'IP addresses'], ['Port numbers', 'and sequence', 'numbers']]],
];
const hdrFill = [C.cream, '#f6d9cc', C.teal, C.tealLight];
const hw = 150, dw = 170, bh = 74, x1 = 840;
let body = '';
layers.forEach(([name, unit, headers], i) => {
  const y = 142 + i * 118;
  body += t(40, y + 32, name, { size: 20, weight: 700, fill: C.tealDark });
  body += t(40, y + 58, unit, { size: 16, fill: C.muted });
  const total = dw + headers.length * hw;
  let x = x1 - total;
  headers.forEach((h, k) => {
    // header added by the layer: outermost first; colour by the layer that added it
    const addedBy = headers.length - k; // 1 = transport, 2 = internet, 3 = link
    body += cell(x, y, hw, bh, h, { size: 15, weight: 700, fill: hdrFill[addedBy], edge: C.ink });
    x += hw;
  });
  body += cell(x, y, dw, bh, ['Application', 'data'], { size: 16, weight: 700, fill: hdrFill[0], edge: C.ink });
  if (i < 3) body += arr(x1 - dw / 2 - 0, y + bh + 2, x1 - dw / 2, y + 118 - 4);
});
body += t(40, 118, 'Each layer adds its own header on the way down (one colour per header).', { size: 16, fill: C.muted });
body += ctext(W / 2, 640, 'Going up the stack each layer removes its header. IP addresses stay the same end to end;', { size: 16, fill: C.muted });
body += ctext(W / 2, 664, 'hardware addresses change at every hop.', { size: 16, fill: C.muted });

export const figures = [{
  name: '01-encapsulation-down-the-stack',
  after: '## The four TCP/IP layers in more detail',
  svg: svg(W, 700, 'Encapsulation down the TCP/IP stack', body),
  alt: 'Four rows, one per TCP/IP layer. The application layer holds application data. The transport layer adds a header with port numbers and sequence numbers, making a segment. The internet layer adds source and destination IP addresses, making a packet. The link layer adds hardware (MAC) addresses, making a frame. Going up the stack each layer removes its header; IP addresses stay the same end to end while hardware addresses change at every hop.',
  caption: 'Each layer adds its header on the way down: segment, packet, frame.',
}];
