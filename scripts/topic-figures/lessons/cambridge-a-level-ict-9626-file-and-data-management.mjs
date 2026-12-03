import { svg } from '../style.mjs';
import { C, W, T, tc, arrow } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-file-and-data-management';

const bx = (i) => 20 + i * 120;
const content = { 1: '15', 2: '22', 3: '38' };
let b = '';
// key chips
const chips = [['15 MOD 7 = 1', 130, 165, C.ink], ['22 MOD 7 = 1', 330, 207, C.rust], ['38 MOD 7 = 3', 530, 425, C.ink]];
chips.forEach(([txt, cx, tx, col]) => {
  b += `<rect x="${cx - 80}" y="128" width="160" height="40" rx="20" fill="${col === C.rust ? '#f3dccd' : C.cream}" stroke="${col}" stroke-width="2.5"/>` + T(cx, 154, txt, { size: 17, weight: 700, anchor: 'middle' });
  b += arrow(cx, 170, tx, 276, { color: col, marker: col === C.rust ? 'ahR' : 'ah', w: 3 });
});
for (let i = 0; i < 7; i++) {
  const hot = i === 2;
  b += `<rect x="${bx(i)}" y="280" width="90" height="64" rx="8" fill="${content[i] ? (hot ? '#f3dccd' : C.tealLight) : C.panel}" stroke="${hot ? C.rust : C.tealDark}" stroke-width="2.5"/>`;
  if (content[i]) b += T(bx(i) + 45, 322, content[i], { size: 26, weight: 700, anchor: 'middle' });
  b += T(bx(i) + 45, 372, String(i), { size: 18, weight: 700, anchor: 'middle', fill: C.muted });
}
b += T(20, 400, 'Position', { size: 16, fill: C.muted });
b += arrow(bx(1) + 92, 312, bx(2) - 2, 312, { color: C.rust, marker: 'ahR', w: 3 });
b += tc(450, 440, [['Collision: 22 also gives position 1, which holds 15,', { fill: C.rust, weight: 700 }], ['so 22 is stored in the next free position, 2.', { fill: C.rust, weight: 700 }]], { size: 18 }, 26);
b += tc(450, 508, ['To find 22: go to position 1, see it holds 15, check the next position and find 22.'], { size: 17, fill: C.ink });

export const figures = [{
  name: '01-direct-access-hashing',
  after: '## Methods of file access',
  svg: svg(W, 540, 'Direct access with a hashing method', b, 'Seven positions (0 to 6), position = key MOD 7'),
  alt: 'Seven storage positions numbered 0 to 6 with position = key MOD 7. Key 15 gives remainder 1 so it is stored at position 1. Key 22 also gives remainder 1, which is a collision, so it is stored in the next free position, 2. Key 38 gives remainder 3 so it is stored at position 3. To find 22, go to position 1, see it holds 15, then check the next position.',
  caption: 'Direct access: the position is worked out from the key (key MOD 7). A collision is resolved by using the next free position.',
}];
