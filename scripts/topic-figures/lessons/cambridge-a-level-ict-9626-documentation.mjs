import { svg } from '../style.mjs';
import { C, W, card, arrow, pill } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-documentation';

let b = pill(20, 108, 420, 32, 'Question', { fill: C.tealLight });
b += pill(560, 108, 320, 32, 'Document that answers it', { fill: C.cream });
const qs = ['What did the client ask for?', 'What does the customer table look like?', 'How do I restore the system from a backup?', 'How do I change my password?', 'What does this system cost and offer?'];
const P = 98, H = 84, Y0 = 156;
qs.forEach((q, i) => {
  b += card(20, Y0 + i * P, 420, '', q, { h: H, size: 18, fill: C.tealLight, edge: C.tealDark, align: 'center' }).svg;
  b += arrow(442, Y0 + i * P + H / 2, 558, Y0 + i * P + H / 2, { w: 3 });
});
b += card(560, Y0, 320, 'Requirements and design', 'Reader: client, analysts, designers, developers, testers', { h: H, size: 15, fill: C.cream, edge: C.olive, padTop: 10 }).svg;
b += card(560, Y0 + P, 320, 'Technical', 'Reader: programmers, technicians, support staff', { h: P + H, size: 15, fill: C.cream, edge: C.olive, padTop: 56 }).svg;
b += card(560, Y0 + 3 * P, 320, 'User', 'Reader: day-to-day, non-technical users', { h: H, size: 15, fill: C.cream, edge: C.olive, padTop: 10 }).svg;
b += card(560, Y0 + 4 * P, 320, 'Marketing', 'Reader: potential customers and buyers', { h: H, size: 15, fill: C.cream, edge: C.olive, padTop: 10 }).svg;
b += `<text x="450" y="${Y0 + 4 * P + H + 38}" font-size="16" fill="${C.muted}" text-anchor="middle">The customer table question: technical (or design) documentation.</text>`;

export const figures = [{
  name: '01-which-document',
  after: '## Choosing the right document',
  svg: svg(W, Y0 + 4 * P + H + 64, 'Which document answers the question?', b),
  alt: 'Five questions matched to four documents. What did the client ask for: requirements and design documentation. What does the customer table look like, and how do I restore the system from a backup: technical documentation. How do I change my password: user documentation. What does this system cost and offer: marketing documentation. Each document lists its reader.',
  caption: 'Each question is answered by the document written for that reader: requirements and design, technical, user or marketing.',
}];
