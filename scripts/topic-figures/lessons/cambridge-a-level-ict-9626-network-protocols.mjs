import { svg } from '../style.mjs';
import { C, W, T, tc } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-network-protocols';

const osi = [
  ['Application', 'Services for programs'],
  ['Presentation', 'Formatting, encryption, compression'],
  ['Session', 'Start, manage, end a conversation'],
  ['Transport', 'End-to-end delivery'],
  ['Network', 'Logical addresses, routing'],
  ['Data link', 'Frames, MAC addresses'],
  ['Physical', 'Signals, cables, radio'],
];
const tcp = [['Application', 0, 3, C.cream], ['Transport', 3, 1, C.tealLight], ['Internet', 4, 1, C.sand], ['Network access', 5, 2, '#e4b79a']];
const Y0 = 160, RH = 58;
let b = T(120, 142, 'TCP/IP', { size: 19, weight: 700, anchor: 'middle' }) + T(330, 142, 'OSI layer', { size: 19, weight: 700, anchor: 'middle' }) + T(660, 142, 'Job of the OSI layer', { size: 19, weight: 700, anchor: 'middle' });
tcp.forEach(([n, from, span, fill]) => {
  b += `<rect x="20" y="${Y0 + from * RH}" width="200" height="${span * RH - 6}" rx="10" fill="${fill}" stroke="${C.ink}" stroke-width="2.5"/>`;
  b += T(120, Y0 + from * RH + (span * RH - 6) / 2 + 6, n, { size: 18, weight: 700, anchor: 'middle' });
});
osi.forEach(([n, job], i) => {
  const y = Y0 + i * RH;
  b += `<rect x="240" y="${y}" width="180" height="${RH - 6}" rx="8" fill="${C.panel}" stroke="${C.tealDark}" stroke-width="2.5"/>` + T(330, y + RH / 2 + 3, n, { size: 18, weight: 700, anchor: 'middle' });
  b += `<line x1="420" y1="${y + (RH - 6) / 2}" x2="440" y2="${y + (RH - 6) / 2}" stroke="${C.tealDark}" stroke-width="2.5"/>`;
  b += T(450, y + RH / 2 + 3, job, { size: 18 });
});
b += tc(450, Y0 + 7 * RH + 32, [['Top to bottom: Application, Presentation, Session, Transport, Network, Data link, Physical', { size: 16, fill: C.muted }]], {});
b += tc(450, Y0 + 7 * RH + 60, [['Memory aid: "All People Seem To Need Data Processing"', { size: 17, weight: 700, fill: C.tealDark }]], {});

export const figures = [{
  name: '01-tcpip-and-osi-layers',
  after: '## Protocol layering',
  svg: svg(W, Y0 + 7 * RH + 84, 'TCP/IP layers against the OSI layers', b),
  alt: 'The four TCP/IP layers lined up against the seven OSI layers. TCP/IP Application covers OSI Application, Presentation and Session. Transport matches Transport. Internet matches Network. Network access covers Data link and Physical. Each OSI layer has a job: Application gives services for programs; Presentation formats, encrypts and compresses; Session starts, manages and ends a conversation; Transport gives end-to-end delivery; Network handles logical addresses and routing; Data link handles frames and MAC addresses; Physical handles signals, cables and radio.',
  caption: 'TCP/IP layers lined up with the seven OSI layers, with the job of each OSI layer.',
}];
