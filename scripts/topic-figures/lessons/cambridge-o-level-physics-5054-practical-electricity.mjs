// Figures for Cambridge O Level Physics 5054, Practical electricity (4.4). Wiring and earthing, symbols only.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';
import { wire } from '../cambridge-o-level-physics-helpers.mjs';

export const slug = 'cambridge-o-level-physics-5054-practical-electricity';
const W = 900;

function wiring() {
  const o = [];
  const yL = 200, yN = 290, yE = 380, x0 = 150;
  // source terminals
  o.push(rect(60, 170, 90, 240, '#dfe5e8', C.ink, 3, 10));
  o.push(t(105, 150, 'mains supply', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(105, yL + 8, 'L', { size: 22, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(105, yN + 8, 'N', { size: 22, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(105, yE + 8, 'E', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
  // appliance case (metal, earthed)
  o.push(`<rect x="590" y="140" width="250" height="290" rx="10" fill="#f6f8f8" stroke="${C.ink}" stroke-width="3.5" stroke-dasharray="14 6"/>`);
  o.push(t(715, 166, 'appliance: metal case', { size: 17, weight: 700, anchor: 'middle' }));
  // live wire: through fuse and switch to the heating element
  o.push(wire([[x0, yL], [250, yL]], C.rust, 4));
  o.push(rect(250, yL - 12, 60, 24, '#ffffff', C.ink, 3));
  o.push(line(256, yL, 304, yL, C.ink, 2));
  o.push(wire([[310, yL], [390, yL]], C.rust, 4));
  o.push(dot(390, yL, C.ink, 5), dot(440, yL, C.ink, 5));
  o.push(line(390, yL, 436, yL - 30, C.ink, 4));
  o.push(wire([[440, yL], [630, yL], [630, 240], [650, 240]], C.rust, 4));
  o.push(t(280, yL - 22, 'fuse', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(415, yL - 40, 'switch', { size: 16, weight: 700, anchor: 'middle' }));
  // neutral wire
  o.push(wire([[x0, yN], [800, yN], [800, 240], [770, 240]], C.blue, 4));
  // element
  o.push(rect(650, 228, 120, 24, '#ffffff', C.ink, 3));
  o.push(t(710, 220, 'element', { size: 16, anchor: 'middle', weight: 700 }));
  // earth wire to the case
  o.push(wire([[x0, yE], [590, yE]], C.tealDark, 4));
  o.push(dot(590, yE, C.tealDark, 8));
  // labels on wires
  o.push(t(530, yL - 12, 'live', { size: 17, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(300, yN - 12, 'neutral', { size: 17, weight: 700, fill: C.blue, anchor: 'middle' }));
  o.push(t(300, yE - 12, 'earth', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  const n = note(60, 450, 780, [
    'Switch and fuse go in the LIVE wire',
    'Switch off or fuse blown: appliance cut off from live (a neutral switch would not do this).',
    ['Fault: live touches the metal case → very large current to earth → fuse melts → no shock.', { fill: C.tealDark }],
    'Neutral completes the circuit (close to 0 V); earth carries current only in a fault.',
  ]);
  o.push(n.svg);
  return svg(W, 450 + n.height + 36, 'A mains plug circuit: live, neutral and earth', o.join('\n'));
}

export const figures = [
  { name: '01-live-neutral-earth', after: '### Switches and fuses in the live wire', svg: wiring(),
    alt: 'Wiring diagram of an appliance with a metal case. The live wire runs through a fuse and a switch to the heating element, the neutral wire completes the circuit, and the earth wire connects to the metal case. A panel explains that the switch and fuse belong in the live wire, and that if the live wire touches the case a very large current flows to earth, the fuse melts and the case is no longer live.',
    caption: 'Fuse and switch in the live wire; the earth wire protects the metal case.' },
];
