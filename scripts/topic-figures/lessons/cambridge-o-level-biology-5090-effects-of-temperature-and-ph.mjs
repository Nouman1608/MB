// Cambridge O Level Biology 5090 5.3: shape of the temperature curve with the explanations (lesson and notes agree).
import { C, svg, t } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = 'cambridge-o-level-biology-5090-effects-of-temperature-and-ph';
const x0 = 120, yb = 520, w = 720, top = 190, px = 420;
let b = '';
b += `<rect x="${x0}" y="${top - 70}" width="${px}" height="${yb - top + 70}" fill="#eef4f3" stroke="${C.panelEdge}" stroke-width="2"/>`;
b += `<rect x="${x0 + px}" y="${top - 70}" width="${w - px}" height="${yb - top + 70}" fill="#faf0ea" stroke="${C.panelEdge}" stroke-width="2"/>`;
b += t(x0 + px / 2, top - 42, 'Below the optimum: rate rises', { size: 18, weight: 700, anchor: 'middle' });
b += t(x0 + px / 2, top - 18, 'more kinetic energy, more effective collisions', { size: 15, fill: C.muted, anchor: 'middle' });
b += t(x0 + px + (w - px) / 2, top - 42, 'Above the optimum: rate falls', { size: 18, weight: 700, anchor: 'middle' });
b += t(x0 + px + (w - px) / 2, top - 18, 'active site changes shape: denatured', { size: 15, fill: C.muted, anchor: 'middle' });
b += `<path d="M${x0 + 16},${yb - 14} C${x0 + 170},${yb - 16} ${x0 + 270},${top + 90} ${x0 + px},${top + 90} C${x0 + px + 80},${top + 90} ${x0 + px + 140},${yb - 120} ${x0 + px + 185},${yb - 8}" fill="none" stroke="${C.tealDark}" stroke-width="5" stroke-linecap="round"/>`;
b += `<circle cx="${x0 + px}" cy="${top + 90}" r="9" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`;
b += t(x0 + px, top + 58, 'Optimum', { size: 18, weight: 700, anchor: 'middle' });
b += `<line x1="${x0}" y1="${yb}" x2="${x0 + w + 20}" y2="${yb}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
b += `<line x1="${x0}" y1="${yb}" x2="${x0}" y2="${top - 80}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
b += t(x0 + w / 2, yb + 40, 'Temperature', { size: 19, weight: 700, anchor: 'middle' });
b += `<text transform="translate(66 ${top + 140}) rotate(-90)" font-size="19" font-weight="700" fill="${C.ink}" text-anchor="middle">Rate of reaction</text>`;
export const figures = [{
  name: '01-temperature-curve', after: '## Explaining the temperature effect',
  svg: svg(940, 585, 'Enzyme activity and temperature', b, 'The rate rises to an optimum, then falls'),
  alt: 'A graph of rate of reaction against temperature. The curve rises to a peak marked optimum, then falls. Below the optimum the rate rises because there is more kinetic energy and more effective collisions. Above the optimum the rate falls because the shape of the active site changes and the enzyme is denatured.',
  caption: 'Rate rises with temperature to the optimum, then falls as the enzyme is denatured.',
}];
