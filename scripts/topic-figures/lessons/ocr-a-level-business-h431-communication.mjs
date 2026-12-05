// The communication model: source, message, media, receiver, barriers and feedback.
import { C, svg, t, fin, rect, arrow, wrap } from './_ocr-bus-afin-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-communication';

function build() {
  const o = [];
  const bw = 150, bh = 116, y = 215, xs = [45, 265, 485, 705];
  const items = [
    ['Source', ['Sender who', 'starts the message']],
    ['Message', ['Information or', 'instruction, put into', 'words or signals']],
    ['Media', ['The channel used,', 'such as written,', 'oral or electronic']],
    ['Receiver', ['Receives and', 'interprets the', 'message']],
  ];
  items.forEach(([n, body], i) => {
    o.push(rect(xs[i], y, bw, bh, C.tealLight, C.tealDark, 3, 14));
    o.push(t(xs[i] + bw / 2, y + 34, n, { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
    body.forEach((l, k) => o.push(t(xs[i] + bw / 2, y + 62 + k * 20, l, { size: 15, anchor: 'middle' })));
  });
  const ay = y + bh / 2;
  [0, 1, 2].forEach((i) => o.push(arrow(xs[i] + bw + 4, ay, xs[i + 1] - 6, ay, { color: C.tealDark, marker: 'ahT', w: 4 })));
  // barriers above the middle of the path
  const bx = 265, bwid = 370, by = 84, bhh = 96;
  o.push(rect(bx, by, bwid, bhh, '#f3d9c8', C.rust, 3, 14));
  o.push(t(bx + bwid / 2, by + 26, 'Barriers (noise) on the way', { size: 18, weight: 700, anchor: 'middle', fill: C.rust }));
  ['Jargon, wrong medium, overload, noise or distance,', 'technology failure, status gaps, lack of trust,', 'unclear or too long a message'].forEach((l, k) => o.push(t(bx + bwid / 2, by + 48 + k * 17, l, { size: 14, anchor: 'middle' })));
  o.push(arrow(450, by + bhh + 2, 450, ay - 6, { color: C.rust, marker: 'ahR', w: 3 }));
  // feedback loop below
  const fy = y + bh + 56;
  o.push(`<path d="M ${xs[3] + bw / 2} ${y + bh + 4} L ${xs[3] + bw / 2} ${fy} L ${xs[0] + bw / 2} ${fy} L ${xs[0] + bw / 2} ${y + bh + 8}" fill="none" stroke="${C.olive}" stroke-width="4" stroke-linejoin="round" marker-end="url(#ahO)"/>`);
  o.push(t(450, fy - 14, 'Feedback: the receiver\'s response', { size: 18, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(450, fy + 28, 'It tells the source whether the message was understood.', { size: 15, anchor: 'middle', fill: C.olive }));
  return fin('The communication model', o, fy + 52, [
    'Six parts: source, message, media, barriers, receiver, feedback.',
    'It helps diagnose where communication fails and shows why feedback matters.',
    'Real communication is often two-way, which the model simplifies.',
  ]);
}

export const figures = [
  { name: '01-comm-model', after: '## The communication model', svg: build(),
    alt: 'Diagram of the communication model. Source leads to message, then media, then receiver. Barriers, such as jargon, wrong medium, overload, noise or distance, technology failure, status gaps, lack of trust and an unclear or too long message, can block or distort the message on the way. Feedback returns from the receiver to the source and tells the source whether the message was understood.',
    caption: 'The communication model: source, message, media and receiver, with barriers on the way and feedback returning to the source.' },
];
