// Cambridge IGCSE Business 0264, 4.3 Technology and production: ladder of production methods, with CAM and 3D printing (lesson and notes agree on definitions).
import { C, svg, t, arrow } from '../style.mjs';
import { rect, note } from '../shapes.mjs';
import { wrap } from './_cambridge-igcse-commerce-helpers.mjs';

export const slug = 'cambridge-igcse-business-0264-technology-and-production-of-goods-and-services';
function fig() {
  const o = [];
  const steps = [
    ['Hand production', 'People use hand tools; slow, flexible, skilled', '#ffffff', C.muted],
    ['Mechanisation', 'Machines do the work, but a person operates each machine', C.cream, C.olive],
    ['Automation', 'Machines or computer systems carry out tasks with little or no human involvement once set up', C.tealLight, C.tealDark],
  ];
  steps.forEach(([head, txt, fill, edge], i) => {
    const x = 40 + i * 290; const h = 170 + i * 50; const y = 460 - h;
    o.push(rect(x, y, 260, h - 0, fill, edge, 3, 14));
    o.push(t(x + 130, y + 42, head, { size: 23, weight: 700, fill: edge, anchor: 'middle' }));
    wrap(txt, 17, 220).forEach((s, j) => o.push(t(x + 130, y + 78 + j * 23, s, { size: 17, anchor: 'middle' })));
    o.push(t(x + 130, y - 10, 'Step ' + (i + 1), { size: 16, weight: 700, fill: C.muted, anchor: 'middle' }));
  });
  o.push(arrow(300, 395, 328, 395, { w: 4 }));
  o.push(arrow(590, 395, 618, 395, { w: 4 }));
  const ext = (x, head, txt) => {
    o.push(rect(x, 490, 400, 190, '#dfe9f6', C.blue, 3, 14));
    o.push(t(x + 20, 528, head, { size: 21, weight: 700, fill: C.blue }));
    wrap(txt, 17, 360).forEach((s, j) => o.push(t(x + 20, 562 + j * 24, s, { size: 17 })));
  };
  ext(40, 'CAM (Computer-Aided Manufacture)', 'Computers control the machines that make the product.');
  ext(460, '3D printing', 'Builds an object layer by layer from a digital design; suits one-off items, replacement parts and prototypes.');
  const n = note(40, 710, 820, ['CAM and 3D printing are technologies a business might use as it moves up the ladder.']);
  o.push(n.svg);
  return svg(900, Math.ceil(710 + n.height + 40), 'Ladder of production methods', o.join('\n'));
}
export const figures = [
  { name: '01-production-ladder', after: '## A quick ladder of production methods', svg: fig(),
    alt: 'A three-step ladder. Hand production: people use hand tools, slow, flexible and skilled. Mechanisation: machines do the work but a person operates each machine. Automation: machines or computer systems carry out tasks with little or no human involvement once set up. Below, CAM means computers control the machines that make the product, and 3D printing builds an object layer by layer from a digital design, suiting one-off items, replacement parts and prototypes.',
    caption: 'Production methods move from hand production to mechanisation to automation.' },
];
