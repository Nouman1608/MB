// The four TCP/IP layers (revision notes, "The four layers").
import { C, svg } from '../style.mjs';
import { W, table } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-tcp-ip';
const rows = [
  ['Application', ['Protocol used by the program;', 'formats data'], ['HTTP, SMTP, FTP']],
  ['Transport', ['Splits data into segments; ports;', 'TCP numbers, acknowledges,', 'resends'], ['Port numbers']],
  ['Internet', ['Sends packets between networks'], ['Source and destination', 'IP addresses']],
  ['Link', ['Sends frames on the local network'], ['MAC addresses']],
];
const body = table(30, 130, [180, 420, 240], [['Layer', 'Role', 'Adds or uses'], ...rows], { rh: 84, size: 19, aligns: ['c', 'l', 'c'], bold: (r, c) => c === 0, fills: (r) => ['#ffffff', C.tealLight, '#ffffff', C.tealLight][r - 1] });
export const figures = [{
  name: '01-four-layers',
  after: '## 3.14.4.1 The TCP/IP model',
  svg: svg(W, 130 + 84 * 5 + 40, 'The four TCP/IP layers (top to bottom)', body),
  alt: 'Table of the four layers from top to bottom. Application: protocol used by the program, formats data; HTTP, SMTP, FTP. Transport: splits data into segments, ports, TCP numbers, acknowledges and resends; port numbers. Internet: sends packets between networks; source and destination IP addresses. Link: sends frames on the local network; MAC addresses.',
  caption: 'The four TCP/IP layers, application at the top and link at the bottom, with what each layer adds or uses.',
}];
