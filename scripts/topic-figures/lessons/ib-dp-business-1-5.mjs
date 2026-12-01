// Figures for IB DP Business 1.5 Growth and evolution.
// Content is the lesson's own definitions and mechanisms; the unit-cost curve is schematic (no numbers).
import { C, t, arrow, fin, box, row, axes, smooth, dot, rect } from './_ibdp-business-helpers.mjs';

export const slug = 'ib-dp-business-1-5';

function curve() {
  const o = [];
  const x0 = 90, y0 = 380;
  o.push(axes(x0, y0, 440, 270, 'Output', 'Unit (average) cost'));
  const pts = [[30, 70], [120, 150], [210, 195], [300, 195], [390, 150], [430, 100]].map(([a, b]) => [x0 + a, y0 - 280 + b + 0]);
  // schematic U shape: high at left, low in the middle, rising at right
  const U = [[x0 + 30, y0 - 250], [x0 + 110, y0 - 160], [x0 + 190, y0 - 110], [x0 + 270, y0 - 105], [x0 + 350, y0 - 150], [x0 + 420, y0 - 230]];
  o.push(smooth(U, C.tealDark, 5));
  o.push(arrow(x0 + 70, y0 - 235, x0 + 150, y0 - 140, { color: C.olive, marker: 'ahO', w: 4 }));
  o.push(t(x0 + 120, y0 - 226, 'Economies of scale', { size: 16, weight: 700, fill: C.olive }));
  o.push(arrow(x0 + 300, y0 - 140, x0 + 372, y0 - 205, { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(t(x0 + 235, y0 - 70, 'Diseconomies of scale', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(x0 + 235, y0 - 48, '(beyond some point)', { size: 14, fill: C.muted }));
  // right-hand cause cards
  const c1 = box(575, 100, 275, { title: 'Why unit cost falls', body: ['Purchasing: bulk buying lowers the input price per unit.', 'Technical: large machines cost less per unit when spread over more output.'], tone: 'teal', anchor: 'start', size: 14, tsize: 17 });
  o.push(c1.svg);
  const c2 = box(575, 100 + c1.h + 16, 275, { title: 'Why unit cost rises', body: ['Communication: more layers, slower and distorted messages.', 'Coordination: sites and departments pull apart.', 'Motivation: remote staff, more absence and turnover.', 'External: congestion, higher local rents and wages.'], tone: 'rust', anchor: 'start', size: 14, tsize: 17 });
  o.push(c2.svg);
  return fin('Economies and diseconomies of scale', o, Math.max(440, 100 + c1.h + 16 + c2.h + 24), [
    'Unit (average) cost = total cost ÷ output.',
    'Internal economies come from the firm\'s own growth; external ones from the industry or area.',
    'Growth does not always lower costs: beyond some point unit cost rises.',
  ]);
}

function methods() {
  const o = [];
  const top = row(50, 100, [390, 390], [
    { title: 'Internal (organic) growth', body: 'Expansion using the firm\'s own resources.', tone: 'teal', anchor: 'start' },
    { title: 'External (inorganic) growth', body: 'Expansion by involving another business. Methods below.', tone: 'blue', anchor: 'start' },
  ], 20);
  o.push(top.svg);
  const items = [
    ['Merger', 'Two firms agree to combine into one.', 'teal'],
    ['Acquisition / takeover', 'One firm gains control of another, usually by buying its shares; hostile if against the target board\'s wishes.', 'cream'],
    ['Joint venture', 'Two or more firms create a new, jointly owned entity.', 'blue'],
    ['Strategic alliance', 'Firms cooperate on agreed aims but stay legally separate, with no new entity.', 'rust'],
    ['Franchising', 'A franchisor lets a franchisee trade under its brand and methods for fees and royalties.', 'teal'],
  ];
  let y = 100 + top.h + 34;
  o.push(t(450, y - 12, 'External growth methods', { size: 19, weight: 700, anchor: 'middle', fill: C.muted }));
  items.forEach(([h, d, tone]) => {
    const r = row(50, y, [230, 562], [{ title: h, tone }, { body: d, tone: 'white', anchor: 'start' }], 8);
    o.push(r.svg);
    y += r.h + 10;
  });
  return fin('Ways to grow: internal and external', o, y + 12, [
    'A strategic alliance is not a joint venture: no new entity is created.',
    'Do not confuse internal economies (savings from own growth) with internal growth (organic expansion).',
  ]);
}

export const figures = [
  { name: '01-unit-cost-and-scale', after: '## Diseconomies: why bigger can cost more', svg: curve(),
    alt: 'Schematic graph of unit cost against output. The curve falls as output rises, labelled economies of scale, then rises beyond some point, labelled diseconomies of scale. Side panels list why unit cost falls (purchasing and technical economies) and why it rises (communication, coordination, motivation and external diseconomies).',
    caption: 'Unit cost falls with economies of scale and rises beyond some point because of diseconomies.' },
  { name: '02-growth-methods', after: '## Choosing an external growth method', svg: methods(),
    alt: 'Diagram contrasting internal (organic) growth using the firm\'s own resources with external (inorganic) growth involving another business. The external methods are merger, acquisition or takeover, joint venture, strategic alliance and franchising, each with a one-line definition.',
    caption: 'Internal growth uses the firm\'s own resources; external growth involves another business, in five forms.' },
];
