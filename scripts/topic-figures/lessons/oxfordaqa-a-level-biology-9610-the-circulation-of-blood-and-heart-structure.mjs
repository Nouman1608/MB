// Figure for OxfordAQA A-level Biology 9610 Circulation of blood and heart structure (3.2.6): the double circulation.
import { C, svg, t, arrow } from '../style.mjs';
import { note } from '../shapes.mjs';
import { box } from './_oaqa-bio-helpers.mjs';

export const slug = 'oxfordaqa-a-level-biology-9610-the-circulation-of-blood-and-heart-structure';
const W = 900;

function fig() {
  const o = [];
  const w = 110, gap = 67, h = 76, x0 = 40;
  const row1 = [['Vena cava'], ['Right', 'atrium'], ['Right', 'ventricle'], ['Pulmonary', 'artery'], ['Lungs']];
  const row2 = [['Pulmonary', 'vein'], ['Left', 'atrium'], ['Left', 'ventricle'], ['Aorta'], ['Body']];
  const valves1 = [null, ['AV', 'valve'], ['semilunar', 'valve'], null];
  const valves2 = [null, ['AV', 'valve'], ['semilunar', 'valve'], null];
  o.push(t(40, 108, 'Right side: blood from the body to the lungs', { size: 18, weight: 700, fill: C.blue }));
  row1.forEach((l, i) => {
    const x = x0 + i * (w + gap), y = 120;
    box(o, x, y, w, h, l, '#dfe9f6', C.blue, { size: 17, weight: 700 });
    if (i < 4) {
      o.push(arrow(x + w + 2, y + h / 2, x + w + gap - 2, y + h / 2, { w: 3 }));
      if (valves1[i]) valves1[i].forEach((s, k) => o.push(t(x + w + gap / 2, y + h / 2 - 22 + k * 0 - (valves1[i].length - 1 - k) * 15 + 8 - 0, s, { size: 12, anchor: 'middle', weight: 700, fill: C.rust })));
    }
  });
  o.push(arrow(x0 + 4 * (w + gap) + w / 2, 120 + h + 2, x0 + 4 * (w + gap) + w / 2, 120 + h + 52, { w: 3 }));
  o.push(t(x0 + 4 * (w + gap) + w / 2 - 12, 120 + h + 34, 'blood is oxygenated', { size: 14, anchor: 'end', fill: C.muted }));
  o.push(t(40, 328, 'Left side: blood from the lungs to the body', { size: 18, weight: 700, fill: C.rust }));
  row2.forEach((l, i) => {
    const x = x0 + (4 - i) * (w + gap), y = 350;
    box(o, x, y, w, h, l, '#f6e3d6', C.rust, { size: 17, weight: 700 });
    if (i < 4) {
      o.push(arrow(x - 2, y + h / 2, x - gap + 2, y + h / 2, { w: 3 }));
      if (valves2[i]) valves2[i].forEach((s, k) => o.push(t(x - gap / 2, y + h / 2 - 22 + k * 0 - (valves2[i].length - 1 - k) * 15 + 8, s, { size: 12, anchor: 'middle', weight: 700, fill: C.rust })));
    }
  });
  const n = note(40, 470, 820, [
    'Walls and pressure',
    ['Left ventricle wall is thicker than the right: higher pressure to push blood round the whole body.', { fill: C.tealDark }],
    'Both ventricles pump the same volume per beat. Coronary arteries branch from the aorta.',
  ]);
  o.push(n.svg);
  return svg(W, 470 + n.height + 40, 'The double circulation', o.join('\n'));
}

export const figures = [
  { name: '01-double-circulation', after: '## The double circulation', svg: fig(),
    alt: 'Two rows of boxes trace blood through the double circulation. The right side takes blood from the body to the lungs: vena cava, right atrium, through the atrioventricular valve to the right ventricle, through the semilunar valve to the pulmonary artery, then the lungs. Blood is oxygenated in the lungs and the left side returns it to the body: pulmonary vein, left atrium, through the atrioventricular valve to the left ventricle, through the semilunar valve to the aorta, then the body. A panel notes the left ventricle wall is thicker than the right because it needs higher pressure, both ventricles pump the same volume per beat, and the coronary arteries branch from the aorta.',
    caption: 'Blood passes through the heart twice on each circuit of the body.' },
];

