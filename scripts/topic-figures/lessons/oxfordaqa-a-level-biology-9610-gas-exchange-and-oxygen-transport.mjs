// Figure for OxfordAQA A-level Biology 9610 Gas exchange and oxygen transport (3.1.5): surface area to volume of cubes.
// Values are the study guide's worked example 1 (cubes with sides of 1, 2, 4 and 8 cm).
import { C, svg, t } from '../style.mjs';
import { rect, line, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-a-level-biology-9610-gas-exchange-and-oxygen-transport';
const W = 900;

function fig() {
  const o = [];
  const data = [[1, 6, 1, '6 : 1'], [2, 24, 8, '3 : 1'], [4, 96, 64, '1.5 : 1'], [8, 384, 512, '0.75 : 1']];
  const k = 18; // px per cm
  const base = 300;
  const cx = [110, 300, 500, 740];
  data.forEach(([s, sa, v, r], i) => {
    const px = s * k;
    o.push(rect(cx[i] - px / 2, base - px, px, px, i % 2 ? C.cream : C.tealLight, i % 2 ? C.olive : C.tealDark, 3, 2));
    o.push(t(cx[i], base + 34, `Side ${s} cm`, { size: 20, weight: 700, anchor: 'middle' }));
    o.push(t(cx[i], base + 64, `Surface area ${sa} cm²`, { size: 17, anchor: 'middle' }));
    o.push(t(cx[i], base + 90, `Volume ${v} cm³`, { size: 17, anchor: 'middle' }));
    o.push(t(cx[i], base + 124, r, { size: 24, weight: 700, anchor: 'middle', fill: C.rust }));
  });
  o.push(t(450, 128, 'Surface area : volume ratio', { size: 20, weight: 700, anchor: 'middle', fill: C.muted }));
  const n = note(40, 470, 820, [
    'Each time the side doubles',
    ['Surface area is multiplied by 4 and volume by 8, so the ratio halves.', { fill: C.tealDark }],
    'Small organisms rely on diffusion; large ones need exchange surfaces and mass transport.',
  ]);
  o.push(n.svg);
  return svg(W, 470 + n.height + 40, 'Why large organisms need exchange systems', o.join('\n'));
}

export const figures = [
  { name: '01-cube-ratio', after: '## Surface area to volume ratio', svg: fig(),
    alt: 'Four cubes drawn to scale with sides of 1, 2, 4 and 8 cm. Their surface areas are 6, 24, 96 and 384 square centimetres and their volumes 1, 8, 64 and 512 cubic centimetres, giving surface area to volume ratios of 6 to 1, 3 to 1, 1.5 to 1 and 0.75 to 1. A panel explains that doubling the side multiplies surface area by 4 and volume by 8 so the ratio halves, which is why large organisms need exchange surfaces and mass transport.',
    caption: 'Doubling the side multiplies surface area by 4 and volume by 8, so the ratio halves.' },
];

