import { C, svg, panel, t, line, dot, circ, ray, path, sine, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-elementary-particles-oxfordaqa');
export { slug, figures };

{
  let b = panel(30, 100, 410, 380) + panel(460, 100, 410, 380);
  b += t(235, 140, 'Annihilation at rest', { size: 21, weight: 700, anchor: 'middle' });
  b += t(665, 140, 'Pair production', { size: 21, weight: 700, anchor: 'middle' });
  // annihilation: e- and e+ at rest side by side, two photons leave in opposite directions
  const c = [235, 300];
  b += circ(c[0] - 17, c[1], 17, C.teal, C.ink, 3) + circ(c[0] + 17, c[1], 17, C.cream, C.ink, 3);
  b += rt(c[0] - 17, c[1] + 6, 'e^{−}', { size: 16, weight: 700, anchor: 'middle' }) + rt(c[0] + 17, c[1] + 6, 'e^{+}', { size: 16, weight: 700, anchor: 'middle' });
  // wavy photon line ending in a filled arrowhead exactly on the line axis
  const wavy = (x0, y0, x1, y1, amp = 7) => {
    const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = -uy, ny = ux;
    const Lb = L - 34, cyc = Math.max(1, Math.round(Lb / 24)), n = Math.ceil(Lb / 2);
    let d = '';
    for (let i = 0; i <= n; i++) { const sP = (i / n) * Lb, o = amp * Math.sin((sP / Lb) * cyc * 2 * Math.PI); d += (d ? 'L' : 'M') + (x0 + ux * sP + nx * o).toFixed(1) + ',' + (y0 + uy * sP + ny * o).toFixed(1); }
    const bx = x0 + ux * (L - 16), by = y0 + uy * (L - 16);
    const head = [[x1, y1], [bx + nx * 8, by + ny * 8], [bx - nx * 8, by - ny * 8]].map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ');
    return `<path d="${d}" fill="none" stroke="${C.rust}" stroke-width="3.5"/><line x1="${(x0 + ux * Lb).toFixed(1)}" y1="${(y0 + uy * Lb).toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${C.rust}" stroke-width="3.5"/><polygon points="${head}" fill="${C.rust}"/>`;
  };
  b += wavy(c[0] - 40, c[1] - 24, 100, 198) + wavy(c[0] + 40, c[1] + 24, 370, 404);
  b += t(90, 178, 'photon 0.511 MeV', { size: 16, weight: 700, fill: C.rust });
  b += t(380, 440, 'photon 0.511 MeV', { size: 16, weight: 700, fill: C.rust, anchor: 'end' });
  b += t(150, 392, 'opposite directions', { size: 15, fill: C.muted, anchor: 'middle' });
  // pair production
  const N = [660, 290];
  b += wavy(490, 290, 640, 290);
  b += t(490, 238, 'photon', { size: 16, weight: 700, fill: C.rust }) + t(490, 262, 'E ≥ 1.022 MeV', { size: 16, weight: 700, fill: C.rust });
  b += dot(N[0], N[1], C.ink, 11) + t(N[0] - 4, N[1] + 36, 'nucleus', { size: 16, weight: 700, anchor: 'middle' });
  b += ray(N[0] + 12, N[1] - 8, 820, 190, C.ink, 4) + ray(N[0] + 12, N[1] + 8, 820, 395, C.ink, 4);
  b += rt(826, 188, 'e^{−}', { size: 20, weight: 700 }) + rt(826, 412, 'e^{+}', { size: 20, weight: 700 });
  b += t(665, 450, 'the nucleus takes up momentum', { size: 15, fill: C.muted, anchor: 'middle' });
  // energy rules
  b += t(450, 520, 'Total photon energy (or photon energy) = 2 × rest energy + total kinetic energy', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
  add('01-annihilation-pair-production',
    svg(900, 550, 'Annihilation and pair production', b),
    'Left: an electron and positron at rest annihilate and produce two photons of 0.511 MeV each, leaving in opposite directions. Right: a photon of energy at least 1.022 MeV passes near a nucleus and produces an electron and a positron; the nucleus takes up momentum. In both processes the photon energy equals 2 × rest energy plus the total kinetic energy.',
    'Annihilation turns a particle and its antiparticle into photons; pair production turns a photon near a nucleus into a particle–antiparticle pair. The threshold for electron–positron production is 1.022 MeV.',
    '## Pair production');
}
