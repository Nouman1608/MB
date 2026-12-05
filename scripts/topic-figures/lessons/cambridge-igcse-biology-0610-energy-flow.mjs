// Cambridge IGCSE Biology 0610 19.1: the flow of energy from the Sun, in order.
import { C, svg, t, card, arr, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'energy-flow';
export const facts = ['principal source', 'chlorophyll', 'chemical energy', 'respiration', 'decomposers', 'heat'];

function body() {
  let s = '';
  const W = 960, bw = 700, x = (W - bw) / 2;
  const steps = [
    { head: '1. Light energy from the Sun', body: 'Absorbed by chlorophyll in producers', fill: C.tealLight },
    { head: '2. Photosynthesis', body: 'Transfers it to chemical energy in glucose', fill: C.tealLight },
    { head: '3. Feeding', body: 'Passes chemical energy from producer to herbivore to carnivore', fill: C.tealLight },
    { head: '4. Respiration in every organism', body: 'Releases energy from glucose for life processes', fill: C.tealLight },
  ];
  let y = 124;
  steps.forEach((st, i) => {
    if (i > 0) s += arr(W / 2, y - 36, W / 2, y - 4);
    const c = card(x, y, bw, { size: 18, ...st });
    s += c.svg; y += c.h + 40;
  });
  y -= 8;
  s += t(W / 2, y + 22, 'Where the energy ends up', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark });
  y += 44;
  const hw = 400, gap = 30, xl = (W - 2 * hw - gap) / 2;
  const a = card(xl, y, hw, { size: 18, head: '5. Heat', body: 'Energy is eventually transferred to the environment as heat', fill: C.tealLight, minH: 130 });
  const b = card(xl + hw + gap, y, hw, { size: 18, head: '6. Dead material and waste', body: 'Their energy passes to decomposers, which respire and release it as heat', fill: C.tealLight, minH: 130 });
  s += a.svg + b.svg;
  return { s, h: Math.round(y + Math.max(a.h, b.h) + 30) };
}
const out = body();
export const figures = [{
  name: '01-flow-in-order', after: '### The complete flow',
  svg: svg(960, out.h, 'Energy flow in order', out.s, 'Energy flows one way; nutrients cycle'),
  alt: 'Four boxes joined by downward arrows. One: light energy from the Sun is absorbed by chlorophyll in producers. Two: photosynthesis transfers it to chemical energy in glucose. Three: feeding passes chemical energy from producer to herbivore to carnivore. Four: respiration in every organism releases energy from glucose for life processes. Below, two boxes show where the energy ends up. Five: energy is eventually transferred to the environment as heat. Six: the energy in dead material and waste passes to decomposers, which respire and release it as heat.',
  caption: 'Energy enters as light from the Sun and leaves as heat; it flows one way and is not recycled.',
}];
