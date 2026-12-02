// AQA GCSE Physics 8463, Static electricity (4.2.4 static). Charging by rubbing; electric field of charged spheres.
import { svg, panel, t, arrow } from '../style.mjs';
import { C, sb, box } from '../aqa-gcse-physics-helpers.mjs';

export const slug = 'aqa-gcse-physics-8463-static-electricity';

function rubbing() {
  const o = [];
  // two insulators rubbed together; electrons move from A to B
  o.push(box(110, 150, 220, 110, '#efe0a8', C.ink, 3));
  o.push(box(570, 150, 220, 110, C.tealLight, C.ink, 3));
  o.push(t(220, 190, 'Material A', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(t(680, 190, 'Material B', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(t(220, 225, 'loses electrons', { size: 16, anchor: 'middle', fill: C.muted }));
  o.push(t(680, 225, 'gains electrons', { size: 16, anchor: 'middle', fill: C.muted }));
  o.push(arrow(345, 205, 555, 205, { color: C.blue, w: 5 }));
  o.push(t(450, 190, 'electrons (negative)', { size: 16, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(450, 238, 'rubbed from A on to B', { size: 15, anchor: 'middle', fill: C.blue }));
  for (const x of [140, 190, 240, 290]) o.push(t(x, 255, '+', { size: 26, weight: 700, anchor: 'middle', fill: C.rust }));
  for (const x of [600, 650, 700, 750]) o.push(t(x, 255, '−', { size: 28, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(220, 300, 'Left with equal positive charge', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(680, 300, 'Negatively charged', { size: 17, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(panel(40, 335, 820, 170));
  o.push(t(60, 370, 'Only electrons move. Protons stay in the nuclei of atoms.', { size: 17, weight: 700 }));
  o.push(t(60, 400, 'Insulators keep the charge where it was rubbed on: static charge does not flow.', { size: 16 }));
  o.push(t(60, 432, 'Same type of charge: repel.   Different types: attract.', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(60, 460, 'Both are non-contact forces, stronger when the charged objects are closer.', { size: 16 }));
  o.push(t(60, 488, 'Rod and cloth rubbed together: charges equal in size and opposite in sign.', { size: 15, fill: C.muted }));
  return svg(900, 530, 'Charging by rubbing', o.join('\n'));
}

function sphere(cx, cy, sign) {
  let s = '';
  const n = 8, r = 40;
  for (let k = 0; k < n; k++) {
    const a = (k / n) * 2 * Math.PI;
    const c = Math.cos(a), si = Math.sin(a);
    const r1 = r + 4, r2 = r + 68;
    if (sign > 0) s += `<line x1="${cx + c * r1}" y1="${cy + si * r1}" x2="${cx + c * r2}" y2="${cy + si * r2}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
    else s += `<line x1="${cx + c * r2}" y1="${cy + si * r2}" x2="${cx + c * r1}" y2="${cy + si * r1}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
  }
  s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${sign > 0 ? C.rust : C.blue}" stroke="${C.ink}" stroke-width="3"/>`;
  s += t(cx, cy + 12, sign > 0 ? '+' : '−', { size: 40, weight: 700, anchor: 'middle', fill: '#ffffff' });
  return s;
}

function fields() {
  const o = [];
  o.push(panel(40, 110, 400, 345));
  o.push(panel(460, 110, 400, 345));
  o.push(t(240, 145, 'Positive sphere', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(660, 145, 'Negative sphere', { size: 20, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(sphere(240, 290, 1));
  o.push(sphere(660, 290, -1));
  o.push(t(240, 432, 'arrows point away from the sphere', { size: 15, anchor: 'middle' }));
  o.push(t(660, 432, 'arrows point towards the sphere', { size: 15, anchor: 'middle' }));
  o.push(t(450, 490, 'The arrow shows the direction of the force on a small positive charge placed there.', { size: 16, anchor: 'middle' }));
  o.push(t(450, 518, 'Lines are closest together at the surface: the field is strongest close to the charged object.', { size: 16, anchor: 'middle', fill: C.muted }));
  return svg(900, 545, 'Electric field of an isolated charged sphere', o.join('\n'));
}

export const figures = [
  { name: '01-charging-by-rubbing', after: '## How rubbing charges an object', svg: rubbing(),
    alt: 'Two insulating materials rubbed together. Electrons are rubbed off material A, which is left with an equal positive charge, and on to material B, which becomes negatively charged. Only electrons move; protons stay in the nuclei. The charges are equal in size and opposite in sign. Same types of charge repel and different types attract, both non-contact forces.',
    caption: 'Rubbing moves electrons from one insulator to the other: the gainer is negative, the loser equally positive.' },
  { name: '02-sphere-fields', after: '## Electric fields', svg: fields(),
    alt: 'Electric field of an isolated charged sphere drawn as straight radial lines. For a positive sphere the arrows point away from the sphere; for a negative sphere they point towards it. The lines are closest together at the surface, showing the field is strongest close to the object.',
    caption: 'Field of a charged sphere: radial lines, out for positive, in for negative, closest at the surface.' },
];
