import { C, svg, panel, t, rt, poly, ray, dash, dot, line, make, ax, P, rect } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-hubbles-law-and-the-big-bang-theory');
export { slug, figures };
{
  let b = panel(30, 100, 420, 440) + panel(470, 100, 400, 440);
  b += t(240, 138, 'Redshift of spectral lines', { size: 19, weight: 700, anchor: 'middle' });
  // spectrum strips: lab lines at wavelengths (px) proportional to lambda; observed = lab*(1+z)
  const x0 = 70, W = 340, lam = [0.22, 0.42, 0.78], z = 0.12;
  const strip = (y, lines, lab) => rect(x0, y, W, 56, '#1e2a44', C.ink, 2) + lines.map((p) => line(x0 + p * W, y + 4, x0 + p * W, y + 52, '#ffffff', 4)).join('') + t(x0, y - 10, lab, { size: 16, weight: 700 });
  b += strip(200, lam, 'Laboratory');
  b += strip(330, lam.map((p) => p * (1 + z)), '');
  b += t(x0, 408, 'Distant galaxy', { size: 16, weight: 700 });
  for (const p of lam) b += dash(x0 + p * W, 258, x0 + p * W * (1 + z), 328, C.muted, 1.8);
  b += ray(x0, 440, x0 + W, 440, C.ink, 3) + t(x0, 466, 'shorter', { size: 15 }) + t(x0 + W, 466, 'longer wavelength', { size: 15, anchor: 'end' });
  b += t(240, 500, 'every line shifts by the same fraction Δλ/λ', { size: 15, fill: C.muted, anchor: 'middle' });
  // v-d graph
  b += t(670, 138, "Hubble's law", { size: 19, weight: 700, anchor: 'middle' });
  const ox = 530, oy = 440, m = P(ox, oy, 270, 230);
  b += ax(ox, oy, 320, 250, 'distance d', 'recession speed v', { dy: 44 });
  b += poly([m(0, 0), m(1, 1)], C.rust, 4.5);
  b += rt(m(0.25, 0.75)[0] - 10, m(0.25, 0.75)[1] - 20, 'v = H_{0}d', { size: 19, weight: 700, fill: C.rust, anchor: 'middle' });
  b += t(m(0.62, 0.3)[0], m(0.62, 0.3)[1], 'gradient = H₀', { size: 17, weight: 700, anchor: 'start' });
  b += t(670, 522, 'the greater the distance, the greater the redshift', { size: 15, fill: C.muted, anchor: 'middle' });
  add('01-redshift-and-hubble-graph',
    svg(900, 570, "Redshift and Hubble's law", b),
    'Left: a laboratory spectrum with three lines above the spectrum of a distant galaxy in which every line is shifted to a longer wavelength by the same fraction, with dashed lines joining each line to its shifted position. Right: graph of recession speed v against distance d, a straight line through the origin with gradient H0, so v equals H0 d.',
    "Spectral lines from distant galaxies are shifted to longer wavelengths by the same fraction, and the recession speed v is proportional to distance d (v ≈ H₀d), a straight line through the origin.",
    "## Hubble's law");
}
