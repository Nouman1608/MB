// AQA GCSE Physics 8463, Electromagnetic waves (4.6.2). The EM spectrum with uses.
import { svg, t, arrow } from '../style.mjs';
import { C, box } from '../aqa-gcse-physics-helpers.mjs';

export const slug = 'aqa-gcse-physics-8463-electromagnetic-waves';

function spectrum() {
  const o = [];
  const w = 116, gap = 6, x0 = 26, y = 150, h = 60;
  const groups = [
    { n: 'Radio', f: '#e8d8c4', u: ['TV and', 'radio'] },
    { n: 'Microwave', f: '#efe0a8', u: ['Satellite', 'communications;', 'cooking'] },
    { n: 'Infrared', f: '#e8b4a0', u: ['Heaters;', 'cooking;', 'infrared', 'cameras'] },
    { n: 'Visible', f: 'url(#vis)', u: ['Fibre optic', 'communications'] },
    { n: 'Ultraviolet', f: '#cdbbe6', u: ['Energy', 'efficient', 'lamps; sun', 'tanning'] },
    { n: 'X-rays', f: '#b9c7e0', u: ['Medical', 'imaging and', 'treatments'] },
    { n: 'Gamma', f: '#a9b8d6', u: ['Medical', 'imaging and', 'treatments'] },
  ];
  o.push(`<defs><linearGradient id="vis" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#e45b4c"/><stop offset="0.25" stop-color="#e8b43c"/><stop offset="0.5" stop-color="#7fbf5a"/><stop offset="0.75" stop-color="#4a8fd0"/><stop offset="1" stop-color="#7a52b8"/></linearGradient></defs>`);
  groups.forEach((g, i) => {
    const x = x0 + i * (w + gap);
    o.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${g.f}" stroke="${C.ink}" stroke-width="2.5"/>`);
    o.push(t(x + w / 2, y + 36, g.n, { size: 17, weight: 700, anchor: 'middle', fill: g.n === 'Visible' ? '#ffffff' : C.ink }));
    g.u.forEach((s, k) => o.push(t(x + w / 2, y + h + 32 + k * 20, s, { size: 15, anchor: 'middle' })));
  });
  o.push(t(x0 + 3 * (w + gap) + w / 2, y - 12, 'red → violet', { size: 14, anchor: 'middle', fill: C.muted }));
  o.push(arrow(x0 + 14, 108, 874, 108, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(t(x0 + 14, 96, 'long wavelength, low frequency', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(874, 96, 'short wavelength, high frequency', { size: 16, weight: 700, anchor: 'end', fill: C.tealDark }));
  o.push(t(450, 345, 'All travel at the same speed in a vacuum or air (questions give 3.0 × 10⁸ m/s).  v = f λ', { size: 16, anchor: 'middle', fill: C.muted }));
  o.push(t(450, 372, 'Ultraviolet: skin ageing, skin cancer risk.  X-rays and gamma rays: ionising, gene mutation and cancer.', { size: 16, anchor: 'middle', fill: C.rust }));
  return svg(900, 400, 'The electromagnetic spectrum', o.join('\n'));
}

export const figures = [
  { name: '01-em-spectrum', after: '## 4.6.2.1 The spectrum', svg: spectrum(),
    alt: 'The electromagnetic spectrum from radio, microwave, infrared, visible light (red to violet), ultraviolet, X-rays to gamma rays, running from long wavelength and low frequency to short wavelength and high frequency. Uses are listed under each group, such as TV and radio, satellite communications and cooking, heaters and infrared cameras, fibre optic communications, energy efficient lamps and sun tanning, and medical imaging and treatments. All travel at the same speed in a vacuum or air.',
    caption: 'The electromagnetic spectrum: from radio (long wavelength, low frequency) to gamma rays (short wavelength, high frequency).' },
];
