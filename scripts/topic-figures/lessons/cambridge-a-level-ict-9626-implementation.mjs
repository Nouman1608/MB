import { svg, panel } from '../style.mjs';
import { C, W, T, tc } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-implementation';

function grid(px, title, sub, stageOf) {
  let s = panel(px, 112, 420, 400);
  s += T(px + 210, 148, title, { size: 22, weight: 700, anchor: 'middle' });
  s += T(px + 210, 176, sub, { size: 17, anchor: 'middle', fill: C.muted });
  const gx = px + 110, gy = 250;
  for (let c = 0; c < 3; c++) s += T(gx + c * 98 + 45, gy - 14, `Module ${c + 1}`, { size: 15, weight: 700, anchor: 'middle' });
  for (let r = 0; r < 3; r++) {
    s += T(px + 20, gy + r * 78 + 40, `Location ${r + 1}`, { size: 15, weight: 700 });
    for (let c = 0; c < 3; c++) {
      const st = stageOf(r, c);
      s += `<rect x="${gx + c * 98}" y="${gy + r * 78}" width="90" height="64" rx="8" fill="${st === 1 ? C.mustard : C.tealLight}" stroke="${st === 1 ? C.ink : C.tealDark}" stroke-width="2.5"/>`;
      s += T(gx + c * 98 + 45, gy + r * 78 + 42, String(st), { size: 24, weight: 700, anchor: 'middle' });
    }
  }
  return s;
}
let b = grid(20, 'Phased', 'Part of the system, everywhere', (r, c) => c + 1);
b += grid(460, 'Pilot', 'All of the system, in one place first', (r) => (r === 0 ? 1 : 2));
b += tc(450, 548, ['Number = the order in which each part is changed over (1 first, highest number last)'], { size: 17, fill: C.muted });

export const figures = [{
  name: '01-phased-vs-pilot',
  after: '## Phased vs pilot',
  svg: svg(W, 580, 'Phased versus pilot implementation', b),
  alt: 'Two grids of modules and locations. In phased implementation, one module at a time is changed over in every location: module 1 first, then module 2, then module 3. In pilot implementation, all modules are changed over in one location first, then the other locations follow.',
  caption: 'Phased changes part of the system everywhere, one module at a time. Pilot changes the whole system in one place first.',
}];
