// AQA GCSE Biology 4.7.2: predator-prey cycle (qualitative graph; no numbers).
import { C, svg, t } from '../style.mjs';
import { axes, dash } from '../shapes.mjs';
export const slug = 'aqa-gcse-biology-8461-organisation-of-an-ecosystem';
function build() {
  const W = 900, x0 = 110, y0 = 470, gw = 700, gh = 330;
  let o = axes(x0, y0, gw, gh, 'Time', 'Population size');
  const px = (i) => x0 + 10 + (i / 140) * (gw - 40);
  const pts = (amp, mid, phase) => {
    const a = [];
    for (let i = 0; i <= 140; i++) { const th = (i / 140) * 2 * Math.PI * 2 - phase; a.push(`${i ? 'L' : 'M'}${px(i).toFixed(1)},${(y0 - mid - amp * Math.sin(th)).toFixed(1)}`); }
    return a.join(' ');
  };
  const phaseLag = Math.PI / 2;
  o += `<path d="${pts(90, 180, 0)}" fill="none" stroke="${C.tealDark}" stroke-width="5" stroke-linecap="round"/>`;
  o += `<path d="${pts(60, 150, phaseLag)}" fill="none" stroke="${C.rust}" stroke-width="5" stroke-linecap="round"/>`;
  const preyPeakX = px(17.5), predPeakX = px(35);
  const preyPeakY = y0 - 180 - 90, predPeakY = y0 - 150 - 60;
  o += dash(preyPeakX, preyPeakY, preyPeakX, y0, C.tealDark);
  o += dash(predPeakX, predPeakY, predPeakX, y0, C.rust);
  o += `<line x1="${preyPeakX + 4}" y1="${y0 - 14}" x2="${predPeakX - 4}" y2="${y0 - 14}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
  o += t((preyPeakX + predPeakX) / 2, y0 - 30, 'time lag', { size: 16, anchor: 'middle', fill: C.muted, italic: true });
  o += t(preyPeakX - 10, preyPeakY - 12, 'Prey peak first', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' });
  o += t(predPeakX + 90, predPeakY - 12, 'Predator peak, later', { size: 17, weight: 700, fill: C.rust, anchor: 'middle' });
  o += `<line x1="640" y1="170" x2="680" y2="170" stroke="${C.tealDark}" stroke-width="5"/>` + t(692, 176, 'Prey', { size: 18 });
  o += `<line x1="640" y1="200" x2="680" y2="200" stroke="${C.rust}" stroke-width="5"/>` + t(692, 206, 'Predators', { size: 18 });
  o += t(450, 540, 'prey rise → predators rise (later) → prey fall → predators fall (later) → repeat', { size: 18, anchor: 'middle', weight: 700 });
  o += t(450, 568, 'The predator line is usually lower because there are fewer predators than prey.', { size: 17, anchor: 'middle', fill: C.muted });
  return svg(W, 600, 'Predator–prey cycles', o, 'The prey peak comes before the predator peak');
}
export const figures = [{
  name: '01-predator-prey-cycle', after: '## Predator–prey cycles', svg: build(),
  alt: 'A graph of population size against time with two wavy lines. The prey line peaks first and the predator line peaks later, with a time lag marked between the two peaks. The predator line is lower than the prey line. Text below reads prey rise, predators rise later, prey fall, predators fall later, then the cycle repeats.',
  caption: 'Prey numbers peak before predator numbers, and the predator line is usually lower.',
}];
