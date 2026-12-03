import { C, svg, panel, t, tl, line, dash, box, dim, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-biological-measurement');
export { slug, figures };

// 01 the normal ECG waveform
{
  const base = 340, x0 = 110, per = 350;
  const gauss = (x, c, a, sd) => a * Math.exp(-((x - c) ** 2) / (2 * sd * sd));
  const V = (x) => { let v = 0; for (const o of [0, per]) { const u = x - o; v += gauss(u, 90, 28, 15) + gauss(u, 190, -22, 6) + gauss(u, 207, 150, 6.5) + gauss(u, 226, -34, 7) + gauss(u, 335, 52, 26); } return v; };
  let s = panel(30, 110, 840, 430);
  s += line(x0, base, x0 + 740, base, C.panelEdge, 2);
  let d = '';
  for (let x = 0; x <= 740; x += 2) d += (x ? 'L' : 'M') + (x0 + x) + ',' + (base - V(x)).toFixed(1);
  s += `<path d="${d}" fill="none" stroke="${C.rust}" stroke-width="4.5" stroke-linejoin="round"/>`;
  // letters
  s += t(x0 + 90, base - 28 - 12, 'P', { size: 22, weight: 700, anchor: 'middle' });
  s += t(x0 + 190, base - 150 + 8, 'QRS', { size: 22, weight: 700, anchor: 'end' });
  s += t(x0 + 335, base - 52 - 12, 'T', { size: 22, weight: 700, anchor: 'middle' });
  // R to R
  s += dim(x0 + 207, 176, x0 + 207 + per, 176, 'R to R: one period T', { ly: 164, size: 16 });
  s += dash(x0 + 207, 178, x0 + 207, base - 154, C.muted, 2) + dash(x0 + 207 + per, 178, x0 + 207 + per, base - 154, C.muted, 2);
  // descriptions below
  const D = (x, lines, c = C.ink) => tl(x, base + 62, lines, { size: 15, weight: 700, anchor: 'middle', fill: c }, 19);
  s += D(x0 + 90, ['atria', 'depolarise']) + D(x0 + 207, ['ventricles', 'depolarise']) + D(x0 + 335, ['ventricles', 'repolarise']);
  s += line(x0 + 124, base, x0 + 184, base, C.tealDark, 6);
  s += line(x0 + 154, base + 10, x0 + 154, base + 112, C.tealDark, 2) + tl(x0 + 154, base + 136, ['flat PR section:', 'AV node delay'], { size: 15, weight: 700, fill: C.tealDark, anchor: 'middle' }, 19);
  s += box(30, 555, 840, 90, ['P: small, rounded (little atrial muscle). QRS: tallest and sharpest (most muscle, fast conduction).', 'T: lower and broader (slower process). Heart rate = 60/T beats per minute.'], { size: 16, weight: 600, lh: 28 });
  add('01-ecg-waveform',
    svg(900, 670, 'The normal ECG waveform', s),
    'Graph of potential difference against time showing two heartbeats of a normal ECG. Each beat has a small rounded P wave from atrial depolarisation, a flat PR section while the AV node delays the signal, a tall sharp QRS complex from ventricular depolarisation, and a lower broader T wave from ventricular repolarisation. The distance between successive R peaks is one period T.',
    'The normal ECG: a small P wave, a flat PR section, a tall sharp QRS complex and a lower, broader T wave, repeating once per heartbeat.',
    '## The normal ECG waveform');
}
