// Figure for OxfordAQA A-level Biology 9610 Heart disease and risk factors (3.2.7): atheroma to myocardial infarction.
import { C, svg, t, arrow } from '../style.mjs';
import { wbox } from './_oaqa-bio-helpers.mjs';

export const slug = 'oxfordaqa-a-level-biology-9610-heart-disease-may-be-associated-with-specific-risk-factors';
const W = 900;

function fig() {
  const o = [];
  const steps = [
    ['1', 'Endothelium damaged (for example by high blood pressure or smoke chemicals)'],
    ['2', 'Lipids, including cholesterol, and white blood cells build up in the wall'],
    ['3', 'Fibrous plaque forms and bulges into the lumen'],
    ['4', 'Lumen narrows; wall loses elasticity; blood pressure may rise further'],
  ];
  o.push(t(40, 100, 'Atheroma develops in four steps', { size: 20, weight: 700, fill: C.muted }));
  const w = 190, gap = 20;
  steps.forEach(([n, b], i) => {
    const x = 40 + i * (w + gap);
    wbox(o, x, 115, w, 140, 'Step ' + n, b, 21, i % 2 ? C.cream : C.tealLight, i % 2 ? C.olive : C.tealDark, { size: 15 });
    if (i < 3) o.push(arrow(x + w + 1, 185, x + w + gap - 1, 185, { w: 3 }));
  });
  o.push(t(40, 300, 'Two consequences', { size: 20, weight: 700, fill: C.muted }));
  wbox(o, 40, 315, 380, 130, 'Aneurysm', 'Wall beneath the atheroma is weakened; high pressure makes it bulge; it may burst and bleed', 40, '#f6e3d6', C.rust);
  wbox(o, 480, 315, 380, 130, 'Thrombosis', 'Atheroma damages or breaks the endothelium; clotting is triggered; the thrombus may block the artery or break away and block a smaller one', 40, '#f6e3d6', C.rust);
  o.push(arrow(670, 450, 670, 480, { color: C.rust, marker: 'ahR', w: 4 }));
  wbox(o, 180, 482, 680, 130, 'Myocardial infarction', 'Thrombus on atheroma in a coronary artery interrupts blood flow. Cardiac muscle beyond gets no oxygen or glucose, cannot respire aerobically, makes too little ATP, and the muscle cells die.', 66, '#dfe9f6', C.blue);
  return svg(W, 650, 'From atheroma to heart attack', o.join('\n'));
}

export const figures = [
  { name: '01-atheroma-to-infarction', after: '## How atheroma develops', svg: fig(),
    alt: 'A flow diagram. Atheroma develops in four steps: the endothelium is damaged, lipids including cholesterol and white blood cells build up in the artery wall, a fibrous plaque forms and bulges into the lumen, and the lumen narrows and the wall loses elasticity. Two consequences follow: an aneurysm, where the weakened wall bulges and may burst, and thrombosis, where a clot forms on the atheroma and may block the artery or a smaller one. A thrombus in a coronary artery interrupts blood flow, so cardiac muscle gets no oxygen or glucose, makes too little ATP and dies, which is a myocardial infarction.',
    caption: 'Atheroma raises the risk of aneurysm and thrombosis; a thrombus in a coronary artery causes myocardial infarction.' },
];

