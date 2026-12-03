import { C, svg, tx, rect, pill, para } from './_o-level-business-7115-helpers.mjs';
export const slug = 'cambridge-o-level-business-7115-environmental-and-ethical-issues';
let b = '';
b += pill(30, 170, 200, 130, ['Business', 'decision'], { fill: C.mustard, edge: C.ink, size: 22, sw: 3 });
const items = [
  [120, 'Private cost', 'Paid by the business itself, such as wages or materials', C.blue, '#e3ecf7'],
  [236, 'External cost', 'Harmful effect on third parties, such as pollution affecting residents', C.rust, '#f3d9c8'],
  [352, 'External benefit', 'Helpful effect on third parties, such as jobs for the local community', C.tealDark, C.tealLight],
];
items.forEach(([y, h, d, e, f]) => {
  b += rect(330, y, 540, 96, { fill: f, edge: e, sw: 3 });
  b += tx(350, y + 32, h, { size: 21, weight: 700, fill: e });
  b += para(350, y + 60, d, 490, { size: 17 });
  b += `<line x1="232" y1="235" x2="326" y2="${y + 48}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
});
b += tx(450, 500, 'Method: list effects on the business, list who else is affected, then label each as an external cost or benefit.', { size: 16, anchor: 'middle', fill: C.muted });
export const figures = [{
  name: '01-externalities',
  svg: svg(900, 530, 'Tracing who bears the cost', b),
  alt: 'A business decision leads to three kinds of effect. A private cost is paid by the business itself, such as wages or materials. An external cost is a harmful effect on third parties, such as pollution affecting residents. An external benefit is a helpful effect on third parties, such as jobs for the local community.',
  caption: 'Externalities fall on third parties rather than on the business making the decision.',
  after: '## Externalities: tracing who bears the cost',
}];
