// AQA GCSE Physics 8463, Red-shift (4.8.2). Absorption lines shifted to longer wavelength (symbols only; notes and lesson use different examples).
import { svg, panel, t, arrow } from '../style.mjs';
import { C } from '../aqa-gcse-physics-helpers.mjs';

export const slug = 'aqa-gcse-physics-8463-red-shift';

function shift() {
  const o = [];
  const x0 = 200, w = 600, h = 54;
  o.push(`<defs><linearGradient id="spec" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#7a52b8"/><stop offset="0.25" stop-color="#4a8fd0"/><stop offset="0.5" stop-color="#7fbf5a"/><stop offset="0.75" stop-color="#e8b43c"/><stop offset="1" stop-color="#e45b4c"/></linearGradient></defs>`);
  const rows = [['Laboratory', 0, C.ink], ['Galaxy X', 36, C.blue], ['Galaxy Y', 72, C.rust]];
  const lines = [150, 300, 430];
  rows.forEach(([name, sh, col], i) => {
    const y = 150 + i * 100;
    o.push(t(x0 - 16, y + 34, name, { size: 18, weight: 700, anchor: 'end', fill: col }));
    o.push(`<rect x="${x0}" y="${y}" width="${w}" height="${h}" fill="url(#spec)" stroke="${C.ink}" stroke-width="2.5"/>`);
    for (const l of lines) o.push(`<line x1="${x0 + l + sh}" y1="${y}" x2="${x0 + l + sh}" y2="${y + h}" stroke="#101828" stroke-width="5"/>`);
    if (i > 0) o.push(arrow(x0 + lines[0], y + h + 14, x0 + lines[0] + sh - 2, y + h + 14, { color: col, marker: i === 1 ? 'ah' : 'ahR', w: 3 }));
  });
  for (const l of lines) o.push(`<line x1="${x0 + l}" y1="${150 + h}" x2="${x0 + l}" y2="${150 + 200}" stroke="${C.muted}" stroke-width="1.5" stroke-dasharray="5 6"/>`);
  o.push(t(x0, 128, 'shorter wavelength', { size: 15, fill: C.muted }));
  o.push(t(x0 + w, 128, 'longer wavelength', { size: 15, fill: C.muted, anchor: 'end' }));
  o.push(t(x0 + w / 2, 128, 'dark absorption lines', { size: 15, fill: C.muted, anchor: 'middle' }));
  o.push(panel(40, 450, 820, 160));
  o.push(t(60, 484, 'Same pattern of lines, but every line at a longer wavelength: red-shift, so the galaxy is receding.', { size: 16, weight: 700 }));
  o.push(t(60, 514, 'Increase in wavelength = observed wavelength − laboratory wavelength.', { size: 16 }));
  o.push(t(60, 544, 'Further away → faster recession → bigger increase in wavelength.', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(60, 574, 'This is evidence that space is expanding, which supports the Big Bang theory.', { size: 16 }));
  o.push(t(60, 598, '(Galaxy Y shows a bigger red-shift than galaxy X in this diagram.)', { size: 14, fill: C.muted }));
  return svg(900, 640, 'Red-shift in a galaxy spectrum', o.join('\n'));
}

export const figures = [
  { name: '01-red-shift-spectra', after: '## What red-shift is', svg: shift(),
    alt: 'Three spectra with the same pattern of dark absorption lines. The laboratory spectrum has the lines at fixed wavelengths; galaxy X has every line shifted to a longer wavelength; galaxy Y has them shifted further. The increase in wavelength is the observed wavelength minus the laboratory wavelength. Further away means faster recession and a bigger increase in wavelength, evidence that space is expanding.',
    caption: 'Red-shift: the same absorption-line pattern at longer wavelengths; further galaxies show bigger shifts.' },
];
