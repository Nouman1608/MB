// AQA GCSE Physics 8463, Waves in air, fluids and solids (4.6.1). Transverse and longitudinal waves; wave graphs.
import { svg, panel, t, arrow } from '../style.mjs';
import { C, poly, sb } from '../aqa-gcse-physics-helpers.mjs';

export const slug = 'aqa-gcse-physics-8463-waves-in-air-fluids-and-solids';

function types() {
  const o = [];
  // transverse
  o.push(panel(30, 105, 840, 220));
  o.push(t(50, 135, 'Transverse wave', { size: 19, weight: 700, fill: C.blue }));
  const y0 = 225, x0 = 90, wl = 240, A = 55;
  const pts = [];
  for (let i = 0; i <= 480; i += 4) pts.push([x0 + i, y0 - A * Math.sin((i / wl) * 2 * Math.PI)]);
  o.push(`<line x1="${x0 - 20}" y1="${y0}" x2="${x0 + 600}" y2="${y0}" stroke="${C.muted}" stroke-width="1.5" stroke-dasharray="6 6"/>`);
  o.push(poly(pts, C.blue, 4.5));
  const cx1 = x0 + wl / 4, cx2 = x0 + wl / 4 + wl;
  o.push(`<line x1="${cx1}" y1="${y0 - A - 6}" x2="${cx2}" y2="${y0 - A - 6}" stroke="${C.ink}" stroke-width="2.5" marker-start="url(#ah)" marker-end="url(#ah)"/>`);
  o.push(t((cx1 + cx2) / 2, y0 - A - 16, 'wavelength', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(`<line x1="${x0 + 3 * wl / 4 + 0}" y1="${y0}" x2="${x0 + 3 * wl / 4}" y2="${y0 + A}" stroke="${C.rust}" stroke-width="3" marker-end="url(#ahR)"/>`);
  o.push(t(x0 + 3 * wl / 4, y0 + A + 24, 'amplitude', { size: 14, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(cx1, y0 - A + 32, 'crest', { size: 14, anchor: 'middle', fill: C.muted }));
  o.push(arrow(x0 + 520, 160, x0 + 600, 160, { w: 4 }));
  o.push(t(x0 + 560, 150, 'energy transfer', { size: 14, anchor: 'middle' }));
  o.push(t(740, 190, 'oscillations ⟂', { size: 14, fill: C.muted }));
  o.push(t(740, 210, 'to energy transfer', { size: 14, fill: C.muted }));
  // longitudinal
  o.push(panel(30, 345, 840, 230));
  o.push(t(50, 375, 'Longitudinal wave', { size: 19, weight: 700, fill: C.tealDark }));
  const lx0 = 90, ly = 470;
  for (let k = 0; k < 41; k++) {
    const x = lx0 + k * 15 + 8 * Math.sin((k / 10) * 2 * Math.PI + Math.PI / 2) * 1.6;
    for (const dy of [-30, -10, 10, 30]) o.push(`<circle cx="${x.toFixed(1)}" cy="${ly + dy}" r="4.5" fill="${C.tealDark}"/>`);
  }
  // compressions where dots are closest: derive centres
  o.push(t(lx0 + 37.5, ly + 62, 'compression', { size: 14, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(lx0 + 262.5, ly + 62, 'rarefaction', { size: 14, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(arrow(x0 + 520, 420, x0 + 600, 420, { w: 4 }));
  o.push(t(x0 + 560, 410, 'energy transfer', { size: 14, anchor: 'middle' }));
  o.push(t(740, 520, 'oscillations ∥', { size: 14, fill: C.muted }));
  o.push(t(740, 540, 'to energy transfer', { size: 14, fill: C.muted }));
  return svg(900, 600, 'Transverse and longitudinal waves', o.join('\n'));
}

function graphs() {
  const o = [];
  const y0 = 270, A = 60;
  const mk = (ox, title, xl, key) => {
    let s = panel(ox - 20, 110, 400, 330);
    s += t(ox + 180, 142, title, { size: 19, weight: 700, anchor: 'middle' });
    s += `<line x1="${ox}" y1="${y0}" x2="${ox + 350}" y2="${y0}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
    s += `<line x1="${ox}" y1="${y0 + 100}" x2="${ox}" y2="${y0 - 100}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
    s += t(ox + 350, y0 - 10, xl, { size: 16, weight: 700, anchor: 'end' });
    s += t(ox + 10, y0 - 104, 'displacement', { size: 15, weight: 700 });
    const pts = [];
    for (let i = 0; i <= 300; i += 4) pts.push([ox + 20 + i, y0 - A * Math.sin((i / 150) * Math.PI)]);
    s += poly(pts, key === 'wl' ? C.blue : C.rust, 4.5);
    s += `<line x1="${ox + 20}" y1="${y0 + 85}" x2="${ox + 320}" y2="${y0 + 85}" stroke="${C.ink}" stroke-width="2.5" marker-start="url(#ah)" marker-end="url(#ah)"/>`;
    s += t(ox + 170, y0 + 108, key === 'wl' ? 'one wavelength' : 'one period T', { size: 15, weight: 700, anchor: 'middle' });
    s += `<line x1="${ox + 95}" y1="${y0}" x2="${ox + 95}" y2="${y0 - A}" stroke="${C.ink}" stroke-width="2" stroke-dasharray="5 5"/>`;
    s += t(ox + 103, y0 - A - 6, 'amplitude', { size: 14 });
    s += t(ox + 180, 425, key === 'wl' ? 'gives wavelength and amplitude' : 'gives period and amplitude (then f = 1/T)', { size: 15, anchor: 'middle', fill: C.muted });
    return s;
  };
  o.push(mk(70, 'Displacement–distance', 'distance', 'wl'));
  o.push(mk(480, 'Displacement–time', 'time', 'T'));
  o.push(t(450, 475, 'v = f λ   |   T = 1 / f   |   wave speed = distance ÷ time', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  return svg(900, 500, 'Wave graphs', o.join('\n'));
}

export const figures = [
  { name: '01-transverse-longitudinal', after: '## 4.6.1.1 Transverse and longitudinal', svg: types(),
    alt: 'A transverse wave drawn as a sine curve with crest, wavelength and amplitude marked and the oscillations perpendicular to the direction of energy transfer, and a longitudinal wave drawn as columns of particles with compressions and rarefactions, with oscillations parallel to the direction of energy transfer.',
    caption: 'Transverse waves oscillate perpendicular to the energy transfer; longitudinal waves oscillate parallel to it.' },
  { name: '02-wave-graphs', after: '## 4.6.1.2 Describing waves', svg: graphs(),
    alt: 'Two wave graphs. A displacement–distance graph shows one wavelength as one full cycle along the distance axis and the amplitude. A displacement–time graph shows the period as one full cycle along the time axis, and the amplitude, with f equal to 1 over T. v equals f lambda.',
    caption: 'Displacement–distance gives the wavelength; displacement–time gives the period (f = 1/T).' },
];
