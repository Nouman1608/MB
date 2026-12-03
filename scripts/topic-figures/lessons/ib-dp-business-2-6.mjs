// Figures for IB DP Business 2.6 Communication.
// Content is the lesson's own four dimensions for describing a method; no example numbers.
import { C, t, arrow, fin, box, row } from './_ibdp-business-helpers.mjs';

export const slug = 'ib-dp-business-2-6';

function dims() {
  const o = [];
  o.push(t(450, 106, 'Describe any communication method along four dimensions', { size: 19, weight: 700, anchor: 'middle', fill: C.muted }));
  const r1 = row(50, 126, [395, 395], [
    { title: '1. Formality', body: ['Formal: uses official channels, often the chain of command; usually recorded.', 'Informal: outside official channels, such as conversations and chat.'], tone: 'teal', anchor: 'start' },
    { title: '2. Medium', body: ['Written: letters, reports, memos.', 'Oral: meetings, briefings, phone calls.', 'Visual: diagrams, charts, posters.', 'Digital: email, intranet, messaging, video calls.'], tone: 'cream', anchor: 'start' },
  ], 10);
  o.push(r1.svg);
  const y2 = 126 + r1.h + 20;
  const r2 = row(50, y2, [395, 395], [
    { title: '3. Direction', body: ['Vertical: up or down the hierarchy.', 'Horizontal: between people at the same level.'], tone: 'blue', anchor: 'start' },
    { title: '4. Flow', body: ['One-way: no response expected, such as a notice.', 'Two-way: the receiver can reply, so understanding can be checked.'], tone: 'rust', anchor: 'start' },
  ], 10);
  o.push(r2.svg);
  return fin('Four ways to describe a communication method', o, y2 + r2.h + 30, [
    'Feedback is the receiver\'s response showing whether the message was understood.',
    'A barrier is anything that stops a message being sent, received or understood.',
  ]);
}

export const figures = [
  { name: '01-four-dimensions', after: '## Four ways to describe any method', svg: dims(),
    alt: 'Four dimensions for describing a communication method. Formality: formal or informal. Medium: written, oral, visual or digital. Direction: vertical or horizontal. Flow: one-way or two-way, where two-way lets the receiver reply so understanding can be checked.',
    caption: 'Formality, medium, direction and flow describe any communication method.' },
];
