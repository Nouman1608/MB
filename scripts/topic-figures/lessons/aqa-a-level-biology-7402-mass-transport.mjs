// AQA A-level Biology 7402 3.3.4: haemoglobin dissociation curve and the Bohr effect (shape and shift only, from the notes).
import { C, svg, t, arrow } from '../style.mjs';
import { axes } from '../shapes.mjs';
import { footer, W } from '../aqa-a-bio-helpers.mjs';

export const slug = 'aqa-a-level-biology-7402-mass-transport';

const curve = (x0, w, y0, h, K, n = 3) => {
  const pts = [];
  for (let i = 0; i <= 100; i += 2) {
    const p = i / 100 * 100;
    const s = Math.pow(p, n) / (Math.pow(K, n) + Math.pow(p, n));
    pts.push(`${(x0 + (i / 100) * w).toFixed(1)},${(y0 - s * h).toFixed(1)}`);
  }
  return 'M' + pts.join(' L');
};

function fig() {
  let b = '';
  const x0 = 110, y0 = 420, w = 520, h = 270;
  b += axes(x0, y0, w + 20, h + 20, 'Partial pressure of oxygen', '% saturation of haemoglobin with oxygen');
  // regions
  b += `<rect x="${x0 + 40}" y="${y0 - h - 6}" width="120" height="${h + 6}" fill="${C.cream}" opacity="0.6"/>`;
  b += `<rect x="${x0 + 390}" y="${y0 - h - 6}" width="130" height="${h + 6}" fill="${C.tealLight}" opacity="0.8"/>`;
  b += t(x0 + 100, y0 - h + 14, 'Respiring', { size: 16, anchor: 'middle', weight: 700, fill: C.olive }) + t(x0 + 100, y0 - h + 34, 'tissues:', { size: 16, anchor: 'middle', weight: 700, fill: C.olive }) + t(x0 + 100, y0 - h + 54, 'unloads O₂', { size: 16, anchor: 'middle', weight: 700, fill: C.olive });
  b += t(x0 + 455, y0 - 170, 'Lungs:', { size: 16, anchor: 'middle', weight: 700, fill: C.tealDark }) + t(x0 + 455, y0 - 150, 'loads O₂', { size: 16, anchor: 'middle', weight: 700, fill: C.tealDark });
  b += `<path d="${curve(x0, w, y0, h, 28)}" fill="none" stroke="${C.ink}" stroke-width="4.5"/>`;
  b += `<path d="${curve(x0, w, y0, h, 40)}" fill="none" stroke="${C.rust}" stroke-width="4.5" stroke-dasharray="9 6"/>`;
  b += `<line x1="${x0 + 230}" y1="${y0 - 90}" x2="${x0 + 270}" y2="${y0 - 90}" stroke="${C.ink}" stroke-width="4.5"/>` + t(x0 + 280, y0 - 84, 'S-shaped curve', { size: 17, weight: 700 });
  b += `<line x1="${x0 + 230}" y1="${y0 - 50}" x2="${x0 + 270}" y2="${y0 - 50}" stroke="${C.rust}" stroke-width="4.5" stroke-dasharray="9 6"/>` + t(x0 + 280, y0 - 44, 'More CO₂, lower pH: curve shifts right', { size: 17, weight: 700, fill: C.rust });
  const f = footer(480, [
    'Cooperative binding: the first O₂ binds with difficulty, the shape changes, and the next O₂ binds more easily, giving the S-shape.',
    'Shift right (Bohr effect): lower affinity, so haemoglobin unloads more oxygen.',
  ]);
  b += f.svg;
  return svg(W, Math.round(480 + f.h + 30), 'Haemoglobin and the dissociation curve', b);
}

export const figures = [
  { name: '01-dissociation-curve', after: '## Haemoglobin and the dissociation curve', svg: fig(),
    alt: 'A graph of percentage saturation of haemoglobin with oxygen against partial pressure of oxygen. A solid S-shaped curve is shown, with a dashed curve to its right for more carbon dioxide and lower pH, labelled as the curve shifting right. At high partial pressure, in the lungs, haemoglobin loads oxygen; at low partial pressure, in respiring tissues, it unloads oxygen. Notes explain cooperative binding giving the S-shape and that a shift right means lower affinity and more unloading.',
    caption: 'The S-shaped dissociation curve shifts right when CO2 rises and pH falls, so more oxygen is unloaded.' },
];
