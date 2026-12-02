// Figures for AQA A-level Business 7132, 3.2.1 External environment: social and technological change (Carroll's CSR pyramid).
import { C, svg, t, rect, wrap, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-external-environment-social-technological';

function pyramid() {
  const o = [];
  const layers = [
    ['Philanthropic', 'Contribute to society, such as donations or volunteering', 400, C.cream, C.olive],
    ['Ethical', 'Do what is right and fair beyond the law', 520, '#dfe9f6', C.blue],
    ['Legal', 'Obey the law', 640, C.tealLight, C.tealDark],
    ['Economic', 'Be profitable', 760, '#f3d9c8', C.rust],
  ];
  layers.forEach(([a, b, w, fill, edge], i) => {
    const y = 100 + i * 104, x = 450 - w / 2;
    o.push(rect(x, y, w, 94, fill, edge, 3, 12));
    o.push(t(450, y + 34, a, { size: 22, weight: 700, anchor: 'middle', fill: edge }));
    wrap(b, Math.floor((w - 40) / 9.5)).forEach((l, j) => o.push(t(450, y + 62 + j * 21, l, { size: 17, anchor: 'middle' })));
  });
  return fin('Carroll’s CSR pyramid', o, 530, [
    'Use it to judge how far a business goes: apply the layers to the case.',
    'Paying only what the law requires is the legal layer; a living wage is ethical.',
  ]);
}

export const figures = [
  { name: '01-carroll-pyramid', after: '### Carroll\'s CSR pyramid', svg: pyramid(),
    alt: 'Carroll’s CSR pyramid from base to top: economic (be profitable), legal (obey the law), ethical (do what is right and fair beyond the law) and philanthropic (contribute to society, such as donations or volunteering).',
    caption: 'Carroll’s CSR pyramid, from base to top.' },
];
