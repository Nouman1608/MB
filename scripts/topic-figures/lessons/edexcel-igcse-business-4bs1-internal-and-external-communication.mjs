// Edexcel IGCSE Business 4BS1, Internal and external communication: the process and where barriers arise (2.1).
import { C, svg, t, card, text, pill, body, right } from '../edexcel-igcse-business-helpers.mjs';
import { rect } from '../shapes.mjs';
import { arrow, path } from '../style.mjs';

export const slug = 'edexcel-igcse-business-4bs1-internal-and-external-communication';

function process() {
  const o = [];
  const parts = ['Sender', 'Message', 'Method', 'Receiver', 'Feedback'];
  parts.forEach((p, i) => {
    const x = 30 + i * 172;
    o.push(rect(x, 130, 150, 64, i === 4 ? '#f2e7b8' : '#dce9e7', i === 4 ? C.olive : C.tealDark, 3, 12));
    o.push(t(x + 75, 170, p, { size: 20, weight: 700, anchor: 'middle' }));
    if (i < 4) o.push(arrow(x + 152, 162, x + 170, 162, { color: C.ink, w: 3 }));
  });
  o.push(path('M775,196 C775,240 105,240 105,200', { stroke: C.olive, w: 3, extra: 'stroke-dasharray="7 6" marker-end="url(#ahO)"' }));
  o.push(t(440, 262, 'feedback shows whether the message was understood', { size: 16, fill: C.olive, anchor: 'middle', weight: 700 }));
  o.push(t(30, 300, 'A barrier can arise at any point. Where it arises:', { size: 19, weight: 700 }));
  const rows = [
    ['Sender', 'Jargon; an unclear or incomplete message'],
    ['Method', 'Wrong method; technology failure'],
    ['Receiver', 'Information overload; not listening; first language'],
    ['Organisation', 'Too many levels; staff in different places'],
    ['Attitude', 'Distrust between staff and managers'],
  ];
  rows.forEach(([a, b], i) => {
    const y = 322 + i * 62;
    o.push(pill(30, y, 190, 46, a, { color: 'sand', size: 17 }));
    o.push(rect(230, y, 640, 46, '#ffffff', C.panelEdge, 2.5, 10));
    o.push(t(248, y + 30, b, { size: 17 }));
  });
  return svg(900, 660, 'How communication works and where it breaks down', body(o));
}

export const figures = [
  { name: '01-process-and-barriers', after: '## 4. Barriers: how they arise', svg: process(),
    alt: 'Five boxes in a chain: sender, message, method, receiver, feedback, with a dashed arrow from feedback back to the sender showing whether the message was understood. Below, barriers grouped by where they arise: sender, jargon or an unclear message; method, wrong method or technology failure; receiver, information overload, not listening or a different first language; organisation, too many levels or staff in different places; attitude, distrust between staff and managers.',
    caption: 'The five parts of communication and where barriers arise.' },
];
