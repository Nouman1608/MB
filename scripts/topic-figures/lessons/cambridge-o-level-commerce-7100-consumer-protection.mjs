import { C, svg, badge, arrow } from '../style.mjs';
import { tx, rect } from './_o-level-commerce-rg-helpers.mjs';

export const slug = 'cambridge-o-level-commerce-7100-consumer-protection';
export const figures = [];

{
  const steps = [
    'Keep proof of purchase',
    'Contact the seller',
    'Make a formal complaint in writing',
    'Use the guarantee or contact the manufacturer',
    'Contact a consumer organisation',
    'Ask the card provider for a refund',
    'Take legal action (last resort)',
  ];
  let body = '';
  steps.forEach((s, i) => {
    const x = 30 + i * 52, y = 112 + i * 62, w = 500;
    const last = i === steps.length - 1;
    body += rect(x, y, w, 52, { fill: last ? '#f3d9c8' : i % 2 ? C.cream : C.tealLight, edge: last ? C.rust : C.tealDark });
    body += badge(x + 32, y + 26, 17, String(i + 1), last ? '#f3d9c8' : C.mustard);
    body += tx(x + 62, y + 33, s, { size: 18, weight: 700 });
  });
  body += tx(700, 190, 'If a step fails,', { size: 19, weight: 700, fill: C.muted });
  body += tx(700, 216, 'move on to the next.', { size: 19, weight: 700, fill: C.muted });
  body += rect(30, 556, 840, 60, { fill: C.cream, edge: C.olive });
  body += tx(450, 593, 'Legal action is the last resort because it takes time and money.', { size: 18, weight: 700, anchor: 'middle', fill: C.olive });
  figures.push({
    name: '01-complaint-steps',
    svg: svg(900, 640, 'A buyer’s complaint steps, in order', body),
    alt: 'A staircase of seven numbered steps: keep proof of purchase, contact the seller, make a formal written complaint, use the guarantee or contact the manufacturer, contact a consumer organisation, ask the card provider for a refund, and take legal action as a last resort.',
    caption: 'Move on to the next step only if the earlier step fails to solve the problem.',
    after: '## Actions by buyers to resolve complaints',
  });
}
