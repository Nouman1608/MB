// The four TCP/IP layers (revision notes 4.9.4), copied from the notes' table.
import { C, svg, t, ctext, arr, W, box } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-tcp-ip-protocol';
export const keys = ['Application', 'Transport', 'Network', 'Link'];

const layers = [
  ['Application', "Programs' messages (HTTP, SMTP, FTP, ...)", 'port of the service', '#d6dff0'],
  ['Transport', 'Segments, port numbers; TCP gives reliable, ordered delivery', 'port number', C.cream],
  ['Network', 'Routes packets between networks', 'IP address', C.tealLight],
  ['Link', 'Delivers frames on the local network', 'MAC address', '#efdfd2'],
];
let b = '';
layers.forEach(([n, role, id, fill], i) => {
  const y = 130 + i * 110;
  b += box(190, y, 520, 90, n, [role, `Identifier: ${id}`], { fill, size: 17 });
});
b += arr(110, 135, 110, 515, { w: 4 });
b += ctext(110, 112, ['Sending', 'down the stack'], { size: 15, weight: 700 }) ;
b += ctext(110, 545, ['each layer', 'adds a header'], { size: 14, fill: C.muted });
b += arr(790, 515, 790, 135, { w: 4 });
b += ctext(790, 112, ['Receiving', 'up the stack'], { size: 15, weight: 700 });
b += ctext(790, 545, ['each layer', 'removes its header'], { size: 14, fill: C.muted });
export const figures = [{
  name: '01-four-layers',
  after: '## The four layers of the TCP/IP stack',
  svg: svg(W, 600, 'The four layers of the TCP/IP stack', b),
  alt: 'Four layers from top to bottom. Application: the messages of programs such as HTTP, SMTP and FTP, identified by the port of the service. Transport: segments and port numbers, with TCP giving reliable, ordered delivery, identified by port number. Network: routes packets between networks, identified by IP address. Link: delivers frames on the local network, identified by MAC address. Sending passes down the stack with each layer adding a header; receiving passes up with each layer removing its header.',
  caption: 'The four TCP/IP layers and the identifier each one uses; data goes down when sending and up when receiving.',
}];
