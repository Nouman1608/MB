// CSMA/CA with RTS/CTS (notes: "CSMA/CA in steps").
import { C, svg, t } from '../style.mjs';
import { W, cell, ctext, arr, ln } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-networking';

let b = '';
const L = [[110, 'Sender'], [330, 'Access point'], [560, 'Receiver'], [790, 'Other devices', 'in range']];
L.forEach(([x, n, n2]) => {
  b += cell(x - 80, 90, 160, n2 ? 58 : 44, n2 ? [n, n2] : [n], { size: 17, weight: 700, fill: C.tealLight, edge: C.tealDark });
  b += `<line x1="${x}" y1="${n2 ? 148 : 134}" x2="${x}" y2="470" stroke="${C.muted}" stroke-width="2" stroke-dasharray="6 6"/>`;
});
const msg = (n, y, x1, x2, label, col = C.ink, mk = 'ah') => {
  const dx = x2 > x1 ? -3 : 3;
  const lw = label.length * 10 + 12, cx = (x1 + x2) / 2;
  return `<rect x="${cx - lw / 2}" y="${y - 30}" width="${lw}" height="24" fill="${C.bg}"/>` + arr(x1, y, x2 + dx, y, { color: col, marker: mk }) + t((x1 + x2) / 2, y - 12, label, { size: 17, weight: 700, anchor: 'middle', fill: col });
};
b += msg(1, 200, 110, 330, '1  RTS');
b += msg(2, 255, 330, 110, '2  CTS', C.rust, 'ahR');
b += msg(2, 310, 330, 790, '2  CTS (all in range hear it)', C.rust, 'ahR');
b += cell(715, 340, 150, 40, 'stay silent', { size: 16, fill: C.cream, edge: C.olive });
b += msg(3, 410, 110, 560, '3  Frame');
b += msg(4, 460, 560, 110, '4  ACK');
b += ctext(450, 500, 'RTS/CTS stops the hidden terminal problem: two devices that cannot hear each other', { size: 16, fill: C.muted });
b += ctext(450, 524, 'but both reach the access point.', { size: 16, fill: C.muted });

export const figures = [{
  name: '01-csma-ca-rts-cts',
  after: '## 3.14.2.4 Wireless networking',
  svg: svg(W, 550, 'CSMA/CA with RTS/CTS', b),
  alt: 'Sequence of four steps between the sender, the access point, the receiver and other devices in range. 1: the sender sends RTS to the access point. 2: the access point replies CTS, which all devices in range hear and so stay silent. 3: the sender transmits the frame. 4: the receiver sends an ACK.',
  caption: 'CSMA/CA with RTS/CTS: RTS, CTS (heard by all devices in range), frame, then ACK.',
}];
