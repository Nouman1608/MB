import { svg } from '../style.mjs';
import { C, W, T, wrap, table } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-wireless-technology';

const rows = [
  ['Wi-Fi', 'Tens of metres', 'Radio via access point, 2.4 and 5 GHz, 802.11 standards, shared bandwidth', 'Local networks, internet access'],
  ['Bluetooth', 'About 10 m', '2.4 GHz, frequency hopping, pairing, low power', 'Headphones, keyboards, speakers'],
  ['Infrared', 'Very short', 'Light, line of sight, cannot pass walls', 'Remote controls'],
  ['Microwave', 'Tens of km', 'Straight line, point-to-point, high bandwidth, needs clear path', 'Tower links, satellite'],
  ['Radio', 'Long', 'Passes walls, broadcast to many', 'Radio and television, mobile phones, walkie-talkies'],
  ['NFC', 'A few cm', 'Magnetic induction, 13.56 MHz, tags need no battery', 'Contactless payment, tickets, quick pairing'],
];
const t = table(20, 112, [120, 140, 340, 260], ['Method', 'Range', 'Key facts', 'Use'], rows, { size: 16 });
const ny = 112 + t.h + 36;
const rule = wrap('Rule of thumb: lower frequency means longer range and better passage through walls; higher frequency means more data but shorter range.', 860, 17);
let b = t.svg;
rule.forEach((l, i) => { b += T(20, ny + i * 24, l, { size: 17, weight: 700, fill: C.tealDark }); });

export const figures = [{
  name: '01-six-wireless-methods',
  after: '## Methods of wireless transmission',
  svg: svg(W, ny + rule.length * 24 + 24, 'The six wireless methods', b),
  alt: 'A table of six wireless methods with range, key facts and use. Wi-Fi: tens of metres, radio via an access point. Bluetooth: about 10 m, 2.4 GHz with frequency hopping. Infrared: very short range, line of sight. Microwave: tens of km, point to point. Radio: long range, passes walls. NFC: a few cm, 13.56 MHz magnetic induction. Lower frequency gives longer range and better passage through walls; higher frequency gives more data but shorter range.',
  caption: 'The six wireless methods compared by range, key facts and use.',
}];
