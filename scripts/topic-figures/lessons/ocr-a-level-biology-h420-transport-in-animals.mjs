// Figure for OCR A Level Biology A (H420) Transport in animals (3.1.2): route of blood through the heart.
// Only the lesson's own route and features of the mammalian heart.
import { C, svg, t, arrow } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'ocr-a-level-biology-h420-transport-in-animals';
const W = 900;

function heart() {
  const o = [];
  const side = (x, head, sub, steps, fill, edge, ac, marker) => {
    o.push(t(x + 130, 118, head, { size: 22, weight: 700, anchor: 'middle', fill: edge }));
    o.push(t(x + 130, 142, sub, { size: 16, anchor: 'middle', fill: C.muted }));
    steps.forEach(([label, kind], i) => {
      const y = 160 + i * 76;
      const isValve = kind === 'valve';
      o.push(rect(x, y, 260, 52, isValve ? '#ffffff' : fill, edge, isValve ? 2.5 : 3.5, isValve ? 26 : 12));
      o.push(t(x + 130, y + 33, label, { size: 19, weight: isValve ? 400 : 700, anchor: 'middle', fill: isValve ? C.muted : C.ink }));
      if (i < steps.length - 1) o.push(arrow(x + 130, y + 54, x + 130, y + 74, { color: ac, marker, w: 3 }));
    });
  };
  side(60, 'Right side', 'deoxygenated blood', [['Vena cava'], ['Right atrium'], ['Tricuspid valve', 'valve'], ['Right ventricle'], ['Pulmonary artery']], '#dfe9f6', C.blue, C.blue, 'ah');
  side(580, 'Left side', 'oxygenated blood', [['Pulmonary vein'], ['Left atrium'], ['Bicuspid valve', 'valve'], ['Left ventricle'], ['Aorta']], '#f3d9c8', C.rust, C.rust, 'ahR');
  o.push(rect(442, 130, 16, 360, '#ffffff', C.panelEdge, 2.5, 8));
  o.push(`<text transform="translate(432 310) rotate(-90)" font-size="17" font-weight="700" text-anchor="middle" fill="${C.muted}">septum</text>`);
  const n = note(40, 545, 820, [
    'The left ventricle wall is the thickest: it pumps blood to the whole body.',
    ['Semilunar valves sit at the bases of the aorta and pulmonary artery.', { fill: C.tealDark }],
    'Tendinous cords hold the atrioventricular valves; coronary arteries supply the heart muscle.',
  ]);
  o.push(n.svg);
  return svg(W, 545 + n.height + 40, 'The route of blood through the mammalian heart', o.join('\n'));
}

export const figures = [
  { name: '01-heart-route', after: '## The mammalian heart (e)', svg: heart(),
    alt: 'Two columns separated by the septum. The right side carries deoxygenated blood from the vena cava to the right atrium, through the tricuspid valve to the right ventricle and out through the pulmonary artery. The left side carries oxygenated blood from the pulmonary vein to the left atrium, through the bicuspid valve to the left ventricle and out through the aorta. Notes say the left ventricle wall is thickest and describe the semilunar valves, tendinous cords and coronary arteries.',
    caption: 'The right side pumps deoxygenated blood to the lungs; the left side pumps oxygenated blood to the body.' },
];
