// Figures for Cambridge O Level Physics 5054, Electromagnetic spectrum (3.3). Order, uses and harm as in the notes.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'cambridge-o-level-physics-5054-electromagnetic-spectrum';
const W = 900;

function spectrum() {
  const o = [];
  const names = ['Radio', 'Microwaves', 'Infrared', 'Visible', 'Ultraviolet', 'X-rays', 'Gamma rays'];
  const uses = [['radio and TV,', 'astronomy'], ['satellite TV,', 'microwave ovens'], ['remote controls,', 'thermal imaging'], ['vision,', 'photography'], ['sterilising water,', 'security marking'], ['medical imaging,', 'finding cracks'], ['killing cancer cells,', 'sterilising food']];
  const fills = ['#dce9e7', '#c9e0dc', '#e8dba8', '#f2e7b8', '#eed7a0', '#e8b992', '#e0a27c'];
  const bw = 112, gap = 8, x0 = 34, by = 226, bh = 70;
  // arrows
  o.push(arrow(x0 + 40, 150, x0 + 7 * bw + 6 * gap - 40, 150, { color: C.tealDark, marker: 'ahT', w: 4 }));
  o.push(t(450, 132, 'increasing frequency', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(arrow(x0 + 7 * bw + 6 * gap - 40, 200, x0 + 40, 200, { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(t(450, 180, '', {}));
  o.push(t(450, 186, 'increasing wavelength', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
  names.forEach((nm, i) => {
    const x = x0 + i * (bw + gap);
    o.push(rect(x, by, bw, bh, fills[i], C.ink, 2.5, 8));
    o.push(t(x + bw / 2, by + 42, nm, { size: nm.length > 9 ? 16 : 18, weight: 700, anchor: 'middle' }));
    o.push(t(x + bw / 2, by + 106, uses[i][0], { size: 14, anchor: 'middle', fill: C.muted }));
    o.push(t(x + bw / 2, by + 124, uses[i][1], { size: 14, anchor: 'middle', fill: C.muted }));
  });
  o.push(t(450, 212, '', {}));
  // harm brackets
  const hx = (i) => x0 + i * (bw + gap);
  o.push(line(hx(1), 378, hx(2) + bw, 378, C.olive, 4));
  o.push(t((hx(1) + hx(2) + bw) / 2, 404, 'Heating (excess exposure)', { size: 16, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(line(hx(4), 378, hx(6) + bw, 378, C.rust, 4));
  o.push(t((hx(4) + hx(6) + bw) / 2, 404, 'Ionising: can damage cells', { size: 16, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t((hx(4) + hx(6) + bw) / 2, 426, 'risk rises towards the high-frequency end', { size: 14, anchor: 'middle', fill: C.muted }));
  const n = note(60, 460, 780, [
    'Every region: transverse, transfers energy not matter, 3.0 × 10⁸ m/s in a vacuum.',
    ['v = f λ: at a fixed speed, higher frequency means shorter wavelength.', { fill: C.tealDark }],
  ], { head: false });
  o.push(n.svg);
  return svg(W, 460 + n.height + 36, 'The electromagnetic spectrum', o.join('\n'));
}

export const figures = [
  { name: '01-spectrum-order', after: '## The order of the regions', svg: spectrum(),
    alt: 'The seven regions of the electromagnetic spectrum in order from radio, microwaves, infrared, visible, ultraviolet and X-rays to gamma rays, with an arrow showing frequency increasing to the right and wavelength increasing to the left. Each region shows two uses. Heating harm is marked for microwaves and infrared, and ionising harm for ultraviolet, X-rays and gamma rays. All travel at 3.0 times 10 to the 8 metres per second in a vacuum.',
    caption: 'Order of the regions: frequency rises one way, wavelength the other; all share one speed in a vacuum.' },
];
