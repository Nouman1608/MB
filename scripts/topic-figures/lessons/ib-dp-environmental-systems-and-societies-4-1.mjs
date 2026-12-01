// IB DP ESS 4.1 Water systems: the parts of a storm hydrograph (definitions as in guide and notes; shape only, no data).
import { C, svg, panel, t } from '../style.mjs';
import { axes, dash } from '../shapes.mjs';
import { box, curve, F, head } from '../ibdp-ess-helpers.mjs';

export const slug = 'ib-dp-environmental-systems-and-societies-4-1';

function fig() {
  const o = [];
  o.push(panel(20, 110, 860, 480));
  const x0 = 90, y0 = 520;
  o.push(axes(x0, y0, 740, 340, 'Time', 'Discharge'));
  const f = (x) => {
    if (x < 200) return 50;
    if (x < 310) { const u = (x - 200) / 110; return 50 + 200 * (u * u * (3 - 2 * u)); }
    return 62 + 188 * Math.exp(-(x - 310) / 85);
  };
  let d = '';
  for (let x = 0; x <= 640; x += 5) d += `${x === 0 ? 'M' : 'L'}${x0 + x},${(y0 - f(x)).toFixed(1)} `;
  o.push(curve(d, { color: C.blue }));
  o.push(dash(x0, y0 - 50, x0 + 200, y0 - 50, C.muted, 2));
  o.push(t(x0 + 100, y0 - 28, 'baseflow', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  // rainfall peak and discharge peak
  o.push(dash(x0 + 200, y0, x0 + 200, y0 - 320, C.rust, 2.5));
  o.push(t(x0 + 192, y0 - 322, 'peak rainfall', { size: 16, weight: 700, anchor: 'end', fill: C.rust }));
  o.push(dash(x0 + 310, y0, x0 + 310, y0 - 250, C.ink, 2.5));
  o.push(`<line x1="${x0 + 203}" y1="${y0 - 295}" x2="${x0 + 307}" y2="${y0 - 295}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)" marker-start="url(#ah)"/>`);
  o.push(t(x0 + 255, y0 - 305, 'lag time', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(x0 + 318, y0 - 258, 'peak discharge', { size: 17, weight: 700, anchor: 'start' }));
  o.push(t(x0 + 190, y0 - 150, 'rising limb', { size: 17, weight: 700, anchor: 'end', fill: C.blue }));
  o.push(t(x0 + 460, y0 - 190, 'falling (recession) limb', { size: 17, weight: 700, anchor: 'start', fill: C.blue }));
  o.push(box(40, 612, 410, 110, [['Flashier: short lag, high peak', { weight: 700 }], ['urban surfaces, drains, steep slopes,', { size: 15 }], ['saturated or frozen soil, deforestation,', { size: 15 }], ['high stream density', { size: 15 }]], { fill: F.rose, size: 17, lh: 22 }));
  o.push(box(470, 612, 390, 110, [['Slower: long lag, low peak', { weight: 700 }], ['forest, permeable rock and soil,', { size: 15 }], ['gentle slopes, wetlands', { size: 15 }]], { fill: F.green, size: 17, lh: 22 }));
  return svg(900, 750, 'A storm hydrograph', o.join('\n'), 'How a river responds to a rainstorm');
}

export const figures = [
  { name: '01-storm-hydrograph', after: '## Storm hydrographs', svg: fig(),
    alt: 'A graph of river discharge against time. Discharge starts at the baseflow level, rises along the rising limb after the peak rainfall to the peak discharge, then declines along the falling or recession limb. The lag time is the gap between peak rainfall and peak discharge. Two boxes below list what makes a basin flashier, with a short lag and high peak, or slower, with a long lag and low peak.',
    caption: 'A storm hydrograph shows baseflow, the rising limb, peak discharge, lag time and the falling limb.' },
];
