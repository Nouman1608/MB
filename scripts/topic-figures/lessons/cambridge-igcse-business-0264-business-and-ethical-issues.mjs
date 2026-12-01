// Cambridge IGCSE Business 0264, 6.4 Business and ethical issues: ways a business may respond (six responses as listed in the lesson).
import { C, svg, t } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'cambridge-igcse-business-0264-business-and-ethical-issues';
function fig() {
  const o = [];
  const steps = [
    ['1', 'Obey the law and go no further', 'Cheapest, but open to criticism'],
    ['2', 'Write an ethical policy', 'Covers wages, suppliers and the environment'],
    ['3', 'Check suppliers', 'Inspections, with deadlines for improvement'],
    ['4', 'Change suppliers or materials', 'Move to ones that meet the policy'],
    ['5', 'Tell customers', 'Labels and promotion, but only what is true'],
    ['6', 'Respond to concerns', 'Raised by employees, customers or campaigners'],
  ];
  steps.forEach(([n, head, sub], i) => {
    const y = 160 + i * 82; const x = 50 + i * 8;
    const [fill, edge] = i === 0 ? ['#f3d9c8', C.rust] : i % 2 ? [C.tealLight, C.tealDark] : [C.cream, C.olive];
    o.push(rect(x, y, 800 - i * 8, 70, fill, edge, 3, 12));
    o.push(`<circle cx="${x + 38}" cy="${y + 35}" r="22" fill="${edge}"/>`);
    o.push(t(x + 38, y + 43, n, { size: 24, weight: 700, fill: '#ffffff', anchor: 'middle' }));
    o.push(t(x + 76, y + 30, head, { size: 21, weight: 700, fill: edge }));
    o.push(t(x + 76, y + 55, sub, { size: 17 }));
  });
  o.push(t(60, 142, 'Do the minimum', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(840, 142, 'Make ethics part of the brand', { size: 17, weight: 700, fill: C.tealDark, anchor: 'end' }));
  const n = note(50, 676, 800, ['Responses range from doing the minimum to making ethics part of the brand.', 'Any claim made to customers must be true.']);
  o.push(n.svg);
  return svg(900, Math.ceil(676 + n.height + 40), 'How a business may respond to ethical issues', o.join('\n'));
}
export const figures = [
  { name: '01-ethical-responses', after: '## How businesses may respond', svg: fig(),
    alt: 'Six numbered responses from doing the minimum to making ethics part of the brand. 1 Obey the law and go no further: cheapest but open to criticism. 2 Write an ethical policy covering wages, suppliers and the environment. 3 Check suppliers through inspections with deadlines for improvement. 4 Change suppliers or materials to ones that meet the policy. 5 Tell customers through labels and promotion, but only what is true. 6 Respond to concerns raised by employees, customers or campaigners.',
    caption: 'Responses to an ethical issue range from the legal minimum to making ethics part of the brand.' },
];
