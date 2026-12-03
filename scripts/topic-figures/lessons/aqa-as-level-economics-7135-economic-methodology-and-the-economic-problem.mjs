// Figures for AQA AS Economics 7135, 3.1.1 Economic methodology and the economic problem.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

const W = 900;
const tx = (x, y, s, col = C.ink, size = 16, anchor = 'start', weight = 700) => t(x, y, s, { size, weight, fill: col, anchor });
const poly = (pts, col, w = 4, da = '') => path('M' + pts.map((p) => p.join(',')).join(' L'), { stroke: col, w, extra: da ? `stroke-dasharray="${da}"` : '' });
const finish = (title, y, o, ls, sub) => {
  const n = note(50, y, 800, ls);
  o.push(n.svg);
  return svg(W, Math.ceil(y + n.height + 40), title, o.join('\n'), sub);
};
export const slug = 'aqa-as-level-economics-7135-economic-methodology-and-the-economic-problem';
const TEAL = { fill: C.tealDark };

// ---------- 1. Positive and normative statements ----------
function posNorm() {
  const o = [];
  const col = (x, head, sub, fill, edge, quotes, reason) => {
    o.push(rect(x, 110, 400, 300, '#ffffff', edge, 2.5, 14));
    o.push(rect(x, 110, 400, 70, fill, edge, 2.5, 14));
    o.push(tx(x + 200, 142, head, C.ink, 22, 'middle'));
    o.push(tx(x + 200, 166, sub, C.ink, 15, 'middle', 400));
    let y = 220;
    quotes.forEach((q) => {
      o.push(tx(x + 24, y, '“' + q[0], C.ink, 17, 'start', 700));
      q.slice(1).forEach((l, i) => o.push(tx(x + 24, y + 22 * (i + 1), l, C.ink, 17, 'start', 700)));
      y += 22 * q.length + 30;
    });
    reason.forEach((l, i) => o.push(tx(x + 24, 345 + i * 22, l, C.muted, 15, 'start', 400)));
  };
  col(40, 'Positive', 'can be tested against evidence', C.tealLight, C.teal,
    [['Bus use in Westford rose by 6%”'], ['Car journeys into the centre', 'fell slightly.”']],
    ['Checkable against passenger data.']);
  col(460, 'Normative', 'contains a value judgement', C.cream, C.mustard,
    [['the subsidy is money well spent”'], ['taxpayers who never take the bus', 'should not have to pay for it.”']],
    ['Cannot be settled by facts alone.']);
  return finish('Positive or normative? An extract from Westford', 440, o, [
    'Quote the exact words and give the reason it is positive or normative.',
    'Both sides might accept the 6% figure; the disagreement is about how much weight',
    ['each value deserves (cleaner air and help for people without cars, or fairness to taxpayers).', TEAL],
  ], 'Invented extract about cheaper bus fares');
}

// ---------- 2. Factors of production in a seaside cafe ----------
function factors() {
  const o = [];
  const cards = [
    ['Land', C.tealLight, C.teal, ['The site on the seafront;', 'the water and energy it draws on']],
    ['Labour', C.cream, C.mustard, ['Baristas, cooks and cleaners']],
    ['Capital', C.tealLight, C.teal, ['Coffee machines, ovens, tables,', 'the delivery bike']],
    ['Enterprise', C.cream, C.mustard, ['The owner, who organised the other', 'factors and risked savings on the business']],
  ];
  cards.forEach(([h, fill, edge, lines], i) => {
    const x = 40 + (i % 2) * 420, y = 110 + Math.floor(i / 2) * 150;
    o.push(rect(x, y, 400, 130, '#ffffff', edge, 2.5, 14));
    o.push(rect(x, y, 400, 46, fill, edge, 2.5, 14));
    o.push(tx(x + 200, y + 32, h, C.ink, 21, 'middle'));
    lines.forEach((l, k) => o.push(tx(x + 200, y + 84 + k * 24 - (lines.length - 1) * 8, l, C.ink, 17, 'middle', 400)));
  });
  return finish('The four factors of production in a seaside café', 430, o, [
    'Money is not capital until it buys something, such as an oven, used to make goods.',
    ['Groundwater pumped faster than rainfall refills it leaves less for future users.', TEAL],
  ]);
}

// ---------- 3. Straight-line production possibility boundary ----------
const X = (c) => 110 + c * 2.2, Y = (r) => 440 - r * 0.55;
function straight() {
  const o = [];
  o.push(axes(110, 440, 700, 335, 'Cotton (thousand tonnes)', 'Rice (thousand tonnes)'));
  [[200, '200'], [100, '100']].forEach(([r, l]) => o.push(tx(102, Y(r) + 5, l, C.muted, 14, 'end', 400)));
  [[200, '200'], [250, '250'], [300, '300']].forEach(([c, l]) => o.push(tx(X(c), 462, l, C.muted, 14, 'middle', 400)));
  o.push(poly([[X(0), Y(600)], [X(300), Y(0)]], C.blue));
  o.push(dash(X(0), Y(200), X(200), Y(200), C.ink, 1.5)); o.push(dash(X(200), Y(200), X(200), 440, C.ink, 1.5));
  o.push(dash(X(0), Y(100), X(250), Y(100), C.ink, 1.5)); o.push(dash(X(250), Y(100), X(250), 440, C.ink, 1.5));
  o.push(dot(X(0), Y(600), C.mustard, 9)); o.push(dot(X(300), Y(0), C.mustard, 9));
  o.push(dot(X(200), Y(200), C.mustard, 9)); o.push(dot(X(250), Y(100), C.mustard, 9));
  o.push(tx(X(0) + 16, Y(600) + 4, 'All rice: 600', C.ink, 16));
  o.push(tx(X(300) + 18, Y(0) - 30, 'All cotton:', C.ink, 16)); o.push(tx(X(300) + 18, Y(0) - 12, '300', C.ink, 16));
  o.push(tx(X(250) + 20, Y(100) - 26, '+50 cotton costs', C.rust, 16));
  o.push(tx(X(250) + 20, Y(100) - 8, '100 rice', C.rust, 16));
  o.push(arrow(X(200) + 10, Y(200) + 6, X(250) - 8, Y(100) - 6, { color: C.rust, marker: 'ahR', w: 2.5 }));
  return finish('Country Z: a straight-line boundary', 500, o, [
    'Giving up all the rice gains 300 cotton, so 1 tonne of cotton costs 2 tonnes of rice (600 ÷ 300).',
    '1 tonne of rice costs 0.5 tonnes of cotton. Farmland makes 600 rice or 300 cotton (thousand tonnes).',
    ['Opportunity cost is constant: every unit of land is equally good at both crops.', TEAL],
  ]);
}

// ---------- 4. Movements: six mini boundaries ----------
function mini(cx, cy, title, draw) {
  const o = [];
  o.push(rect(cx, cy, 270, 195, '#ffffff', C.panelEdge, 2, 12));
  title.forEach((l, i) => o.push(tx(cx + 135, cy + 24 + i * 19, l, C.ink, 15, 'middle')));
  const ox = cx + 40, oy = cy + 170, w = 200, h = 95;
  o.push(`<line x1="${ox}" y1="${oy}" x2="${ox + w + 12}" y2="${oy}" stroke="${C.ink}" stroke-width="2.5" marker-end="url(#ah)"/>`);
  o.push(`<line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy - h - 12}" stroke="${C.ink}" stroke-width="2.5" marker-end="url(#ah)"/>`);
  o.push(tx(ox + w + 14, oy + 16, 'Cotton', C.muted, 12, 'end', 400));
  o.push(tx(ox - 6, oy - h - 16, 'Rice', C.muted, 12, 'start', 400));
  o.push(draw(ox, oy, w, h));
  return o.join('\n');
}
const arc = (ox, oy, rx, ry, col, sw = 3.5, da = '') => `<path d="M${ox},${oy - ry} A${rx},${ry} 0 0 1 ${ox + rx},${oy}" fill="none" stroke="${col}" stroke-width="${sw}"${da ? ` stroke-dasharray="${da}"` : ''}/>`;
const onArc = (ox, oy, rx, ry, a) => [ox + rx * Math.sin(a), oy - ry * Math.cos(a)];
function movements() {
  const o = [];
  const cells = [
    [['Land switched from rice to cotton', 'Movement along the boundary'], (ox, oy, w, h) => {
      const A = onArc(ox, oy, w * 0.8, h * 0.9, 0.55), B = onArc(ox, oy, w * 0.8, h * 0.9, 1.0);
      return arc(ox, oy, w * 0.8, h * 0.9, C.blue) + arrow(A[0] + 4, A[1] + 6, B[0] - 6, B[1] - 6, { color: C.rust, marker: 'ahR', w: 2.5 }) + dot(A[0], A[1], C.mustard, 7) + dot(B[0], B[1], C.mustard, 7);
    }],
    [['A drought leaves fields unplanted', 'A point inside the boundary'], (ox, oy, w, h) => arc(ox, oy, w * 0.8, h * 0.9, C.blue) + dot(ox + w * 0.35, oy - h * 0.4, C.rust, 8) + tx(ox + w * 0.35 + 14, oy - h * 0.4 + 5, 'Drought', C.rust, 13)],
    [['New irrigation: more of both', 'Outward shift of the boundary'], (ox, oy, w, h) => arc(ox, oy, w * 0.65, h * 0.75, C.blue, 3, '6 5') + arc(ox, oy, w * 0.9, h, C.tealDark) + arrow(...onArc(ox, oy, w * 0.65, h * 0.75, 0.75).map((v, i) => v + (i ? -6 : 6)), ...onArc(ox, oy, w * 0.9, h, 0.75).map((v, i) => v + (i ? 8 : -8)), { color: C.ink, w: 2.5 })],
    [['A new cotton seed raises', 'cotton yields only: a pivot'], (ox, oy, w, h) => arc(ox, oy, w * 0.65, h * 0.85, C.blue, 3, '6 5') + arc(ox, oy, w * 0.95, h * 0.85, C.tealDark) + arrow(ox + w * 0.7, oy - 14, ox + w * 0.93, oy - 14, { color: C.ink, w: 2.5 })],
    [['Flooding ruins farmland for good', 'Inward shift of the boundary'], (ox, oy, w, h) => arc(ox, oy, w * 0.9, h, C.blue, 3, '6 5') + arc(ox, oy, w * 0.65, h * 0.75, C.rust) + arrow(...onArc(ox, oy, w * 0.9, h, 0.75).map((v, i) => v + (i ? 6 : -6)), ...onArc(ox, oy, w * 0.65, h * 0.75, 0.75).map((v, i) => v + (i ? -8 : 8)), { color: C.ink, w: 2.5 })],
    [['Wet lowland for rice, dry upland', 'for cotton: a curved boundary'], (ox, oy, w, h) => arc(ox, oy, w * 0.9, h * 0.95, C.blue) + tx(ox + w * 0.08, oy - h * 0.2, 'Cost of cotton rises', C.rust, 13)],
  ];
  cells.forEach(([title, draw], i) => o.push(mini(30 + (i % 3) * 285, 100 + Math.floor(i / 3) * 210, title, draw)));
  return finish('Choosing the right movement on the boundary', 530, o, [
    'Idle land is a point inside the boundary, not an inward shift: a drought is temporary.',
    'Most boundaries in examination questions are drawn curved, so the cost of cotton rises.',
    ['Every point on the boundary is productively efficient, but not necessarily the right mix.', TEAL],
  ]);
}

export const figures = [
  { name: '01-positive-and-normative', after: '### Positive and normative statements in an extract', svg: posNorm(),
    alt: 'Two columns sorting statements from an invented extract about bus fares in Westford. Positive statements, which can be tested against evidence: bus use rose by 6 percent, and car journeys into the centre fell slightly. Normative statements, which contain a value judgement: the subsidy is money well spent, and taxpayers who never take the bus should not have to pay for it.',
    caption: 'Sorting the Westford extract into positive and normative statements.' },
  { name: '02-factors-in-a-cafe', after: '## 3.1.1.3 Factors of production in a real business', svg: factors(),
    alt: 'Four cards applying the factors of production to a seaside cafe. Land: the seafront site and the water and energy it draws on. Labour: baristas, cooks and cleaners. Capital: coffee machines, ovens, tables and the delivery bike. Enterprise: the owner, who organised the other factors and risked savings.',
    caption: 'The four factors of production applied to a seaside café.' },
  { name: '03-straight-line-boundary', after: '### A straight-line boundary: constant opportunity cost', svg: straight(),
    alt: 'A straight-line production possibility boundary for Country Z with rice in thousand tonnes on the vertical axis and cotton on the horizontal axis. The line runs from 600 of rice at the top to 300 of cotton on the axis. Moving from 200 to 250 of cotton costs 100 of rice, so one tonne of cotton costs two tonnes of rice.',
    caption: 'A straight boundary means constant opportunity cost: 1 tonne of cotton costs 2 tonnes of rice.' },
  { name: '04-movements-on-the-boundary', after: '### Choosing the right movement', svg: movements(),
    alt: 'Six small production possibility diagrams. Switching land between crops is a movement along the boundary. A drought is a point inside the boundary. New irrigation is an outward shift of the whole boundary. A new cotton seed pivots the boundary outwards on the cotton axis. Permanent flooding is an inward shift. A curved boundary shows the opportunity cost of cotton rising.',
    caption: 'Which movement to show on a production possibility diagram.' },
];
