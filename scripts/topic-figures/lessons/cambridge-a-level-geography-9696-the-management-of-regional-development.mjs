// Figure for Cambridge A Level Geography 9696, 14.4 The management of regional development: Italy and the Mezzogiorno (dates printed in both the guide and the notes).
import { C, svg, tx, timeline } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-the-management-of-regional-development';
const W = 900;

function italy() {
  const o = [];
  o.push(timeline([
    { x: 140, date: '1950', text: 'Cassa per il Mezzogiorno set up for land reform, reclamation, irrigation, roads and water.', fill: '#dfe9f6', edge: C.blue, side: 'up' },
    { x: 340, date: 'Late 1950s onwards', text: 'Growth poles: state-controlled firms required to invest in the South.', fill: C.cream, edge: C.olive, side: 'down' },
    { x: 560, date: '1984', text: 'Cassa wound up after criticism of waste and political interference.', fill: '#f3d9c8', edge: C.rust, side: 'up' },
    { x: 760, date: '2012', text: 'Court orders parts of the Taranto steelworks seized over pollution.', fill: '#f3d9c8', edge: C.rust, side: 'down' },
  ], { ay: 290, w: 220 }));
  o.push(tx(450, 540, 'Italy and the Mezzogiorno. Ticks are in date order, not to scale.', { size: 14, anchor: 'middle', fill: C.muted }));
  return svg(W, 565, 'The Mezzogiorno: key dates in policy', o.join('\n'));
}

export const figures = [
  { name: '01-mezzogiorno-timeline', after: '### Policy', svg: italy(),
    alt: 'Timeline for Italy and the Mezzogiorno. 1950: the Cassa per il Mezzogiorno is set up for land reform, reclamation, irrigation, roads and water. Late 1950s onwards: growth poles, with state-controlled firms required to invest in the South. 1984: the Cassa is wound up after criticism of waste and political interference. 2012: a court orders parts of the Taranto steelworks seized over pollution.',
    caption: 'Italy and the Mezzogiorno: key dates in policy, from the Cassa in 1950 to the Taranto court order in 2012. Ticks are in date order, not to scale.' },
];
