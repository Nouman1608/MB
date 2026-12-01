import { C, svg } from '../style.mjs';
import { tx, rect, para, harrow } from './_o-level-commerce-rg-helpers.mjs';

export const slug = 'oxfordaqa-a-level-business-9625-9725-operations-competitiveness-9725';
export const figures = [];

{
  let b = '';
  const steps = [
    ['Standardised processes', 'make problems visible'],
    ['Teams and Kaizen', 'fix the problems: continuous improvement through small, frequent changes'],
    ['Just in Time', 'reliable processes allow JIT with little inventory'],
  ];
  steps.forEach(([h, s], i) => {
    const x = 30 + i * 295;
    b += rect(x, 115, 250, 150, { fill: C.tealLight, edge: C.tealDark, rx: 14 });
    b += tx(x + 125, 150, h, { size: 18, weight: 700, anchor: 'middle' });
    b += para(x + 16, 182, s, 220, { size: 16 });
    if (i < 2) b += harrow(x + 254, x + 291, 185);
  });
  const lists = [
    ['Benefits', ['Less waste', 'Lower inventory costs', 'Faster response', 'Involved staff'], C.tealDark],
    ['Difficulties', ['Reliance on suppliers', 'Little buffer against disruption', 'Training time', 'Culture change'], C.rust],
  ];
  lists.forEach(([h, items, col], i) => {
    const x = 30 + i * 430;
    b += rect(x, 285, 410, 180, { fill: C.panel, edge: col });
    b += tx(x + 205, 322, h, { size: 22, weight: 700, anchor: 'middle', fill: col });
    items.forEach((s, j) => {
      b += tx(x + 30, 358 + j * 28, '•', { size: 18, weight: 700, fill: col });
      b += tx(x + 52, 358 + j * 28, s, { size: 18 });
    });
  });
  b += rect(30, 485, 840, 54, { fill: C.mustard, edge: C.ink });
  b += tx(450, 519, 'Lean production is wider than JIT: it cuts waste in all forms.', { size: 19, weight: 700, anchor: 'middle' });
  figures.push({
    name: '01-lean-chain',
    svg: svg(900, 565, 'Lean production: how the parts connect', b),
    alt: 'Three boxes joined by arrows. Standardised processes make problems visible. Teams and Kaizen fix the problems through small, frequent changes. Reliable processes then allow Just in Time with little inventory. Below, benefits are less waste, lower inventory costs, faster response and involved staff. Difficulties are reliance on suppliers, little buffer against disruption, training time and culture change.',
    caption: 'Lean production links standardised processes, teams and Kaizen, and JIT, with clear benefits and difficulties.',
    after: '## Lean production',
  });
}
