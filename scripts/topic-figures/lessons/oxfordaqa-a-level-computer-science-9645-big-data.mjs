// Graph schema example (notes: "Graph schema notation").
import { C, svg, t } from '../style.mjs';
import { W, cell, ctext, arr } from '../_oxa-cs-helpers.mjs';
export const slug = 'oxfordaqa-a-level-computer-science-9645-big-data';
const oval = (cx, cy, l1, l2) => `<ellipse cx="${cx}" cy="${cy}" rx="85" ry="52" fill="${C.tealLight}" stroke="${C.tealDark}" stroke-width="3"/>` + t(cx, cy - 6, l1, { size: 18, weight: 700, anchor: 'middle' }) + t(cx, cy + 20, l2, { size: 18, anchor: 'middle' });
let b = '';
// nodes
b += oval(130, 230, 'User', 'Ravi');
b += oval(450, 230, 'Track', '"Blue Hour"');
b += oval(770, 230, 'Artist', 'Nadia Vale');
// edges
b += arr(217, 230, 363, 230, { color: C.ink });
b += t(290, 212, 'listened to', { size: 16, weight: 700, anchor: 'middle', fill: C.rust });
b += arr(537, 230, 683, 230, { color: C.ink });
b += t(610, 212, 'performed by', { size: 16, weight: 700, anchor: 'middle', fill: C.rust });
// property
b += `<line x1="130" y1="282" x2="130" y2="340" stroke="${C.ink}" stroke-width="2.5" stroke-dasharray="7 6"/>`;
b += cell(40, 340, 180, 50, 'Country: India', { size: 17, fill: C.cream, edge: C.olive, sw: 2.5, rx: 0 });
// key
b += `<ellipse cx="352" cy="436" rx="14" ry="9" fill="${C.tealLight}" stroke="${C.tealDark}" stroke-width="2.5"/>`;
b += t(380, 442, 'Oval = node (an entity)', { size: 16 });
b += cell(338, 465, 28, 18, '', { fill: C.cream, edge: C.olive, rx: 0 });
b += t(380, 480, 'Rectangle = property, joined to its oval by a dashed line', { size: 16 });
b += `<line x1="338" y1="510" x2="366" y2="510" stroke="${C.ink}" stroke-width="3"/>`;
b += t(380, 516, 'Solid labelled line = edge (a relationship)', { size: 16 });
export const figures = [{
  name: '01-graph-schema-example',
  after: '## Graph schemas',
  svg: svg(W, 480, 'A graph schema: nodes, properties, edges', '<g transform="translate(0,-70)">' + b + '</g>'),
  alt: 'A graph schema. The oval User Ravi has a dashed line to the rectangle Country: India. A solid edge labelled listened to goes from the User oval to the oval Track Blue Hour. A solid edge labelled performed by goes from the track to the oval Artist Nadia Vale.',
  caption: 'Graph schema: ovals are nodes, the dashed rectangle is a property, and labelled solid lines are edges.',
}];
