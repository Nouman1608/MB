// Figure for Cambridge A Level Geography 9696, 13.4 The management of a tourist destination: Maya Bay timeline (dates printed in both the guide and the notes).
import { C, svg, tx, timeline } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-the-management-of-a-tourist-destination';
const W = 900;

function maya() {
  const o = [];
  o.push(timeline([
    { x: 130, date: 'Before 2000', text: 'Visited mainly by divers and backpackers.', fill: '#dfe9f6', edge: C.blue, side: 'up' },
    { x: 330, date: '2000', text: 'The film The Beach brings fame; mass day trips by speedboat.', fill: C.cream, edge: C.olive, side: 'down' },
    { x: 560, date: 'June 2018', text: 'Bay closed; coral replanted.', fill: '#f3d9c8', edge: C.rust, side: 'up' },
    { x: 770, date: 'January 2022', text: 'Reopened: boats kept out, pier and boardwalk on the far side, no swimming, timed visits with a cap.', fill: C.tealLight, edge: C.tealDark, side: 'down' },
  ], { ay: 280, w: 230 }));
  o.push(tx(450, 560, 'Maya Bay, Ko Phi Phi Leh, Thailand. Ticks are in date order, not to scale.', { size: 14, anchor: 'middle', fill: C.muted }));
  return svg(W, 585, 'Maya Bay, Thailand: key dates', o.join('\n'));
}

export const figures = [
  { name: '01-maya-bay-timeline', after: '### Management', svg: maya(),
    alt: 'Timeline for Maya Bay, Thailand. Before 2000 the bay was visited mainly by divers and backpackers. In 2000 the film The Beach brought fame and mass day trips by speedboat. In June 2018 the bay was closed and coral replanted. In January 2022 it reopened with boats kept out, a pier and boardwalk on the far side, no swimming, and timed visits with a cap on numbers.',
    caption: 'Maya Bay, Thailand: from divers and backpackers to closure in June 2018 and reopening in January 2022 under new rules.' },
];
