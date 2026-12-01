// Figure for Cambridge A Level Mathematics 9709, 5.2 Permutations and combinations: restriction toolkit
// ("must be together": glue into a block; "no two adjacent": k objects make k + 1 gaps; add or multiply) from the notes.
import { svg, panel, t, C } from '../style.mjs';
import { rect } from '../shapes.mjs';
import { W } from '../cambridge-a-level-maths-helpers.mjs';

export const slug = 'cambridge-a-level-mathematics-9709-permutations-and-combinations';

function toolkit() {
  const o = [];
  const disc = (cx, cy, label, fill) => `<circle cx="${cx}" cy="${cy}" r="24" fill="${fill}" stroke="${C.ink}" stroke-width="2.5"/>` + t(cx, cy + 7, label, { size: 19, weight: 700, anchor: 'middle' });

  // 1. together
  o.push(panel(40, 110, 820, 150));
  o.push(t(64, 146, '"Must be together"', { size: 20, weight: 700, fill: C.rust }));
  o.push(rect(440, 140, 120, 80, '#fbefe5', C.rust, 3, 14).replace('<rect', '<rect stroke-dasharray="8 6"'));
  o.push(disc(475, 180, 'A', C.sand), disc(525, 180, 'B', C.sand));
  o.push(disc(620, 180, 'C', C.teal), disc(680, 180, 'D', C.teal));
  o.push(t(500, 238, 'one block', { size: 15, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(64, 188, 'Glue the objects into one block,', { size: 17 }));
  o.push(t(64, 212, 'arrange the blocks, then multiply by', { size: 17 }));
  o.push(t(64, 236, 'the internal arrangements.', { size: 17 }));

  // 2. no two adjacent: k objects make k + 1 gaps
  o.push(panel(40, 280, 820, 190));
  o.push(t(64, 316, '"No two of these are adjacent"', { size: 20, weight: 700, fill: C.tealDark }));
  const k = 4, x0 = 120, step = 100;
  for (let i = 0; i <= k; i++) {
    const gx = x0 + i * step - step / 2;
    o.push(rect(gx - 22, 356, 44, 56, '#ffffff', C.tealDark, 2.5, 8).replace('<rect', '<rect stroke-dasharray="6 5"'));
    o.push(t(gx, 440, `gap ${i + 1}`, { size: 14, weight: 700, anchor: 'middle', fill: C.tealDark }));
  }
  for (let i = 0; i < k; i++) o.push(disc(x0 + i * step, 384, 'O', C.teal));
  o.push(t(64, 336, 'Arrange the others first, then choose gaps for the restricted items.', { size: 16 }));
  o.push(t(590, 384, 'k objects → k + 1 gaps', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(t(590, 408, '(including both ends)', { size: 15, fill: C.muted }));
  o.push(t(590, 440, 'drawn here with k = 4', { size: 14, fill: C.muted }));
  o.forEach((_, i) => i);

  // 3. add or multiply
  o.push(panel(40, 490, 820, 150));
  o.push(t(64, 526, 'Add or multiply?', { size: 20, weight: 700, fill: C.blue }));
  o.push(t(64, 564, 'Multiply', { size: 18, weight: 700, fill: C.blue }));
  o.push(t(160, 564, 'for successive stages that happen together:', { size: 17 }));
  o.push(t(160, 588, 'choose the men  and  choose the women.', { size: 17, fill: C.muted }));
  o.push(t(64, 618, 'Add', { size: 18, weight: 700, fill: C.olive }));
  o.push(t(160, 618, 'for mutually exclusive cases: exactly 2 women  or  exactly 3 women.', { size: 17 }));
  return svg(W, 670, 'Restrictions on arrangements and selections', o.join('\n'));
}

export const figures = [
  { name: '01-restriction-toolkit', after: '## Restrictions: apart', svg: toolkit(),
    alt: 'Three panels. Must be together: glue two objects into one block, arrange the blocks, then multiply by the internal arrangements. No two adjacent: arrange the other objects first, then choose gaps; k objects in a line create k plus 1 gaps including both ends, shown with four objects and five gaps. Add or multiply: multiply for successive stages that happen together, add for mutually exclusive cases.',
    caption: 'Glue for "together", use the k + 1 gaps for "not adjacent", multiply for stages and add for exclusive cases.' },
];
