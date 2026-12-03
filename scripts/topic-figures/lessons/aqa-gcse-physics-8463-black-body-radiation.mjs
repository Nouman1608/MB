// AQA GCSE Physics 8463, Black body radiation (4.6.3). Intensity-wavelength curves, no numbers.
import { svg, panel, t, arrow } from '../style.mjs';
import { C, ax, poly } from '../aqa-gcse-physics-helpers.mjs';

export const slug = 'aqa-gcse-physics-8463-black-body-radiation';

// Planck-shaped curve (arbitrary units): I ~ x^-5 / (exp(c/(x*T)) - 1); curves for larger T lie above at every x.
function curve(T, x0, y0, w, h, scale) {
  const pts = [];
  for (let i = 0; i <= 160; i++) {
    const x = 0.15 + (i / 160) * 3.85; // relative wavelength
    const I = Math.pow(x, -5) / (Math.exp(4.9 / (x * T)) - 1);
    pts.push([x0 + (x / 4) * w, y0 - I * scale * h]);
  }
  return pts;
}

function curves() {
  const o = [];
  const x0 = 120, y0 = 430, w = 650, h = 300;
  o.push(ax(x0, y0, w + 40, h + 30, 'Wavelength', 'Intensity'));
  const hot = curve(1.35, x0, y0, w, h, 1);
  // normalise so the hot peak is at full height
  const peakHot = Math.min(...hot.map((p) => p[1]));
  const k = h / (y0 - peakHot);
  const norm = (T) => curve(T, x0, y0, w, h, k).filter((p) => p[1] > y0 - h - 5);
  const cool = norm(1.0), hotRaw = norm(1.35);
  // keep a visible gap after the cooler peak: the hotter curve stays at least 7 px above the cooler one
  const cpk = cool.reduce((m, p, i) => (p[1] < cool[m][1] ? i : m), 0);
  const hotN = hotRaw.map((p, i) => (i > cpk && i < cool.length ? [p[0], Math.min(p[1], cool[i][1] - 7)] : p));
  o.push(poly(cool, C.blue, 4.5));
  o.push(poly(hotN, C.rust, 4.5));
  const pk = (pts) => pts.reduce((a, b) => (b[1] < a[1] ? b : a));
  const ph = pk(hotN), pc = pk(cool);
  o.push(`<line x1="${ph[0]}" y1="${ph[1]}" x2="${ph[0]}" y2="${y0}" stroke="${C.rust}" stroke-width="2" stroke-dasharray="6 6"/>`);
  o.push(`<line x1="${pc[0]}" y1="${pc[1]}" x2="${pc[0]}" y2="${y0}" stroke="${C.blue}" stroke-width="2" stroke-dasharray="6 6"/>`);
  o.push(t(ph[0] - 12, y0 + 24, 'peak (hotter)', { size: 15, anchor: 'end', fill: C.rust, weight: 700 }));
  o.push(t(pc[0] + 12, y0 + 24, 'peak (cooler)', { size: 15, anchor: 'start', fill: C.blue, weight: 700 }));
  o.push(t(ph[0] + 12, ph[1] - 8, 'Hotter body', { size: 19, weight: 700, fill: C.rust }));
  o.push(t(760, y0 - 40, 'Cooler body', { size: 19, weight: 700, fill: C.blue, anchor: 'end' }));
  o.push(arrow(pc[0], y0 + 52, ph[0], y0 + 52, { color: C.ink, w: 3 }));
  o.push(t(pc[0] + 20, y0 + 58, 'peak shifts to shorter λ', { size: 15, anchor: 'start' }));
  o.push(t(780, 150, 'Hotter: higher at', { size: 16, anchor: 'end', fill: C.muted }));
  o.push(t(780, 172, 'every wavelength', { size: 16, anchor: 'end', fill: C.muted }));
  o.push(t(780, 194, 'Curves never cross', { size: 16, anchor: 'end', fill: C.muted }));
  return svg(900, 520, 'Intensity–wavelength curves', o.join('\n'));
}

export const figures = [
  { name: '01-intensity-wavelength', after: '## Temperature, intensity and wavelength distribution', svg: curves(),
    alt: 'Intensity against wavelength for a hotter and a cooler body. Both curves rise to a peak then fall away. The hotter curve is higher at every wavelength and its peak is at a shorter wavelength. The curves do not cross.',
    caption: 'A hotter body emits more at every wavelength, and its peak moves to a shorter wavelength.' },
];
