// CSMA/CA with RTS/CTS as a sequence diagram (revision notes 4.9.2).
import { C, svg, t, ctext, arr, W, box } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-networking';
export const keys = ['Request to Send', 'Clear to Send', 'ACK', 'hidden node'];

const cols = { s: 160, a: 450, o: 740 };
let b = '';
b += box(70, 108, 180, 56, 'Sender', [], { size: 19, fill: C.tealLight });
b += box(360, 108, 180, 56, 'Access point', [], { size: 19, fill: C.tealLight });
b += box(640, 108, 200, 56, 'Other devices in range', [], { size: 17, fill: '#ffffff' });
Object.values(cols).forEach((x) => { b += `<line x1="${x}" y1="164" x2="${x}" y2="520" stroke="${C.panelEdge}" stroke-width="3" stroke-dasharray="8 6"/>`; });
const msg = (y, from, to, label, color = C.ink, marker = 'ah') => {
  const dir = to > from ? 1 : -1;
  return arr(from + dir * 4, y, to - dir * 6, y, { color, w: 3.5, marker }) + `<rect x="${Math.min(from, to) + 14}" y="${y - 31}" width="${Math.abs(to - from) - 28}" height="24" fill="#f4f6f6"/>` + ctext((from + to) / 2, y - 12, label, { size: 17, weight: 700, fill: color });
};
b += msg(220, cols.s, cols.a, '1. Request to Send (RTS)');
b += msg(300, cols.a, cols.s, '2. Clear to Send (CTS)', C.tealDark, 'ahT');
b += msg(335, cols.a, cols.o, 'heard by devices in range', C.tealDark, 'ahT');
b += '<rect x="690" y="354" width="100" height="26" fill="#f4f6f6"/>' + ctext(740, 372, 'stay quiet', { size: 16, weight: 700, fill: C.tealDark });
b += msg(420, cols.s, cols.a, '3. Data');
b += msg(490, cols.a, cols.s, '4. ACK', C.tealDark, 'ahT');
b += ctext(W / 2, 560, 'RTS/CTS handles the hidden node problem, at the cost of extra frames for each transmission', { size: 17, fill: C.muted });
export const figures = [{
  name: '01-csma-ca-rts-cts',
  after: '## CSMA/CA',
  svg: svg(W, 590, 'CSMA/CA with RTS/CTS', b),
  alt: 'Sequence of messages between the sender, the access point and other devices in range. 1: the sender sends Request to Send to the access point. 2: the access point replies Clear to Send, which every device in range hears and so stays quiet. 3: the sender sends the data. 4: the access point sends an ACK. RTS/CTS handles the hidden node problem at the cost of extra frames for each transmission.',
  caption: 'With RTS/CTS the sender asks first, the access point clears it and silences nearby devices, then data and ACK follow.',
}];
