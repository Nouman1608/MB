import { C, svg, tx, rect, pill, harrow, para } from './_o-level-business-7115-helpers.mjs';
export const slug = 'cambridge-o-level-business-7115-internal-and-external-communication';
let b = '';
const st = [['Sender', 'Person or department passing on the information'], ['Message', 'The information, instruction or idea'], ['Medium', 'The method used, such as a meeting, email or notice'], ['Receiver', 'The person or group the message is meant for'], ['Feedback', 'The receiver’s response']];
st.forEach(([n, d], i) => {
  const x = 30 + i * 173;
  b += pill(x, 120, 148, 54, n, { fill: i === 4 ? C.cream : C.tealLight, edge: i === 4 ? C.olive : C.tealDark, size: 20 });
  b += para(x + 4, 202, d, 140, { size: 15, fill: C.muted });
  if (i < 4) b += harrow(x + 150, x + 170, 147, { w: 3 });
});
b += `<path d="M${30 + 4 * 173 + 74},285 L${30 + 4 * 173 + 74},320 L${30 + 74},320 L${30 + 74},290" fill="none" stroke="${C.olive}" stroke-width="3.5" stroke-dasharray="8 6" marker-end="url(#ahO)"/>`;
b += tx(450, 306, 'Feedback returns to the sender in two-way communication', { size: 16, anchor: 'middle', fill: C.olive, weight: 600 });
b += rect(30, 350, 410, 90, { fill: '#ffffff', edge: C.panelEdge });
b += tx(50, 384, 'One-way', { size: 19, weight: 700, fill: C.rust }) + tx(50, 414, 'No feedback: notices, most letters', { size: 17 });
b += rect(460, 350, 410, 90, { fill: '#ffffff', edge: C.panelEdge });
b += tx(480, 384, 'Two-way', { size: 19, weight: 700, fill: C.tealDark }) + tx(480, 414, 'Feedback given: meetings, phone calls, video calls', { size: 16 });
export const figures = [{
  name: '01-communication-process',
  svg: svg(900, 470, 'The communication process', b),
  alt: 'The five parts of communication in order: sender, message, medium, receiver, feedback. In two-way communication the feedback returns to the sender. One-way communication has no feedback, for example notices and most letters. Two-way communication has feedback, for example meetings, phone calls and video calls.',
  caption: 'Communication is effective when the message is received, understood and acted on.',
  after: '## The communication process',
}];
