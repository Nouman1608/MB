import { C, svg, badge } from '../style.mjs';
import { tx, rect, pill, para } from './_o-level-commerce-rg-helpers.mjs';

export const slug = 'cambridge-o-level-commerce-7100-transport';
export const figures = [];

{
  const steps = [
    ['Road', 'A truck takes the container from the factory to the railway terminal.', C.cream],
    ['Rail', 'A freight train carries it to the port.', C.tealLight],
    ['Sea', 'A crane lifts the container onto a container ship.', C.sand],
    ['Hub port', 'The container may be moved to a smaller ship by transshipment.', C.tealLight],
    ['Road', 'At the destination port a crane lifts it onto a truck, which delivers it to the customer’s door.', C.cream],
  ];
  let body = '';
  steps.forEach(([m, d, fill], i) => {
    const y = 110 + i * 84;
    body += rect(30, y, 840, 72, { fill: C.panel, edge: C.panelEdge });
    body += badge(68, y + 36, 19, String(i + 1), C.mustard);
    body += pill(104, y + 18, 120, 36, m, { fill, size: 18 });
    body += para(246, y + (d.length > 62 ? 30 : 42), d, 600, { size: 18 });
  });
  body += rect(30, 540, 840, 64, { fill: C.mustard, edge: C.ink });
  body += tx(450, 566, 'The goods stay sealed in the container throughout:', { size: 18, weight: 700, anchor: 'middle' });
  body += tx(450, 590, 'not handled again until the customer opens it.', { size: 18, weight: 700, anchor: 'middle' });
  figures.push({
    name: '01-containerised-journey',
    svg: svg(900, 630, 'A containerised journey in five steps', body),
    alt: 'Five numbered steps: a truck takes the container from the factory to the railway terminal; a freight train carries it to the port; a crane lifts it onto a container ship; at a hub port it may be moved to a smaller ship by transshipment; at the destination port a crane lifts it onto a truck for delivery to the customer. The goods stay sealed in the container throughout.',
    caption: 'Containerisation lets goods change between road, rail and sea without being unpacked.',
    after: '## Using more than one method: a journey step by step',
  });
}
