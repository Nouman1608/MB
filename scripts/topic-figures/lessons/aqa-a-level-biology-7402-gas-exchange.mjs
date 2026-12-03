// AQA A-level Biology 7402 3.3.2: counter-current versus parallel flow in a fish gill lamella (from the notes).
import { C, svg, t, arrow, panel } from '../style.mjs';
import { footer, W } from '../aqa-a-bio-helpers.mjs';

export const slug = 'aqa-a-level-biology-7402-gas-exchange';

function flow(y, title, sub, counter) {
  let s = panel(40, y, 820, 250);
  s += t(60, y + 34, title, { size: 21, weight: 700, fill: counter ? C.tealDark : C.rust });
  const x0 = 130, x1 = 770, wy = y + 70, by = y + 150;
  // water strip
  s += `<rect x="${x0}" y="${wy}" width="${x1 - x0}" height="36" fill="#dfe9f6" stroke="${C.blue}" stroke-width="2.5"/>`;
  s += t(x0 - 12, wy + 25, 'Water', { size: 17, weight: 700, anchor: 'end', fill: C.blue });
  s += arrow(x0 + 20, wy + 18, x0 + 100, wy + 18, { color: C.blue, w: 3.5 });
  // blood strip
  s += `<rect x="${x0}" y="${by}" width="${x1 - x0}" height="36" fill="#f3d9c8" stroke="${C.rust}" stroke-width="2.5"/>`;
  s += t(x0 - 12, by + 25, 'Blood', { size: 17, weight: 700, anchor: 'end', fill: C.rust });
  if (counter) s += arrow(x1 - 20, by + 18, x1 - 100, by + 18, { color: C.rust, marker: 'ahR', w: 3.5 });
  else s += arrow(x0 + 20, by + 18, x0 + 100, by + 18, { color: C.rust, marker: 'ahR', w: 3.5 });
  // diffusion arrows (oxygen water -> blood)
  const n = counter ? 8 : 4;
  for (let i = 0; i < n; i++) {
    const x = counter ? x0 + 50 + i * ((x1 - x0 - 100) / (n - 1)) : x0 + 50 + i * 75;
    s += arrow(x, wy + 40, x, by - 4, { color: C.tealDark, marker: 'ahT', w: 3 });
  }
  if (!counter) {
    const ex = x0 + 50 + 3 * 75 + 70;
    s += `<line x1="${ex}" y1="${wy + 40}" x2="${ex}" y2="${by - 4}" stroke="${C.muted}" stroke-width="3" stroke-dasharray="4 5"/>`;
    s += `<text x="${(ex + x1) / 2 + 10}" y="${(wy + by) / 2 + 24}" font-size="17" text-anchor="middle" fill="${C.muted}">equilibrium reached</text>`;
  }
  s += t(450, y + 232, sub, { size: 17, anchor: 'middle', weight: 700 });
  return s;
}

function fig() {
  let b = '';
  b += flow(100, 'Counter-current flow (what gills have)', 'Blood always meets water with a higher oxygen concentration: gradient along the whole lamella.', true);
  b += flow(370, 'Parallel flow (for comparison)', 'Equilibrium is reached partway along, after which no more oxygen diffuses in.', false);
  b += t(450, 650, 'Arrows between the strips: oxygen diffusing from water into blood', { size: 16, anchor: 'middle', fill: C.tealDark });
  const f = footer(670, ['Gill filaments carry many gill lamellae. Constant water and blood flow keep the gradient.']);
  b += f.svg;
  return svg(W, Math.round(670 + f.h + 30), 'The counter-current principle in fish gills', b);
}

export const figures = [
  { name: '01-counter-current', after: '## Fish: gills and the counter-current principle', svg: fig(),
    alt: 'Two panels. In the counter-current panel, water flows left to right and blood flows right to left past it, with oxygen diffusing from water to blood along the whole length of the lamella because blood always meets water with a higher oxygen concentration. In the parallel flow panel both flow left to right and oxygen diffuses in only until equilibrium is reached partway along, after which no more oxygen diffuses in.',
    caption: 'Counter-current flow keeps a concentration gradient along the whole lamella; parallel flow does not.' },
];
