// Edexcel IGCSE Business 4BS1, Economies and diseconomies of scale: the shape of average total cost (5.1.1, 5.1.2).
import { C, svg, t, card, text, pill, body, right } from '../edexcel-igcse-business-helpers.mjs';
import { axes, line, dash } from '../shapes.mjs';
import { path } from '../style.mjs';

export const slug = 'edexcel-igcse-business-4bs1-economies-and-diseconomies-of-scale';

function atc() {
  const o = [];
  o.push(axes(70, 470, 470, 330, 'Output', 'Average total cost (ATC)'));
  // U-shaped curve
  o.push(path('M100,190 C170,350 250,400 310,400 C380,400 440,330 500,210', { stroke: C.blue, w: 5 }));
  o.push(t(150, 160, 'Economies of scale:', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(t(150, 184, 'ATC falls as output rises', { size: 17, fill: C.tealDark }));
  o.push(t(330, 250, 'Diseconomies:', { size: 18, weight: 700, fill: C.rust }));
  o.push(t(330, 274, 'ATC rises', { size: 17, fill: C.rust }));
  o.push(dash(310, 400, 310, 470, C.muted, 2));
  o.push(card(570, 120, 300, 340, 'Causes of diseconomies', [
    ['Communication', { weight: 700 }], 'More layers slow messages', '',
    ['Co-ordination and', { weight: 700 }], ['control', { weight: 700 }], 'Many sites and departments', '',
    ['Motivation', { weight: 700 }], 'Staff feel distant',
  ], { color: 'rust', size: 16, lh: 25 }));
  o.push(card(30, 530, 840, 130, 'Average total cost = total cost ÷ output', [
    'Internal economies: ATC falls as the business’s own output increases.',
    'External economies: ATC falls due to factors outside the business.',
  ], { color: 'sand', size: 17, lh: 28 }));
  return svg(900, 690, 'Economies and diseconomies of scale', body(o));
}

export const figures = [
  { name: '01-atc-curve', after: '## Diseconomies of scale and the limits of growth', svg: atc(),
    alt: 'Sketch graph of average total cost against output. The curve falls, labelled economies of scale, because average total cost falls as output rises, then rises again, labelled diseconomies. A panel lists three causes of diseconomies: communication (more layers slow messages), co-ordination and control (many sites and departments), and motivation (staff feel distant). A box states average total cost equals total cost divided by output; internal economies are falls in average total cost as the business’s own output increases, and external economies are falls due to factors outside the business.',
    caption: 'Average total cost falls with economies of scale and rises with diseconomies; the three causes of diseconomies are shown on the right. The curve is a sketch, not data.' },
];
