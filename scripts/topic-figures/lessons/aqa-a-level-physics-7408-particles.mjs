import { C, svg, panel, t, line, dot, ray, box, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-particles');
export { slug, figures };

// 01 Feynman diagram for beta-minus decay
{
  let s = panel(30, 110, 840, 400);
  const v1 = [330, 330], v2 = [560, 240];
  // time axis
  s += ray(80, 470, 80, 190, C.muted, 3) + t(96, 200, 'time', { size: 17, weight: 600, fill: C.muted });
  // neutron in, proton out
  s += ray(250, 450, v1[0] - 6, v1[1] + 8, C.ink, 4) + t(236, 470, 'n', { size: 24, weight: 700, anchor: 'middle' });
  s += ray(v1[0], v1[1], 250 + 0, 160, C.ink, 4).replace(/x2="250"/, 'x2="270"') + t(262, 150, 'p', { size: 24, weight: 700, anchor: 'middle' });
  // W- wavy line
  let d = `M${v1[0]},${v1[1]}`;
  const L = Math.hypot(v2[0] - v1[0], v2[1] - v1[1]), ux = (v2[0] - v1[0]) / L, uy = (v2[1] - v1[1]) / L;
  for (let i = 1; i <= 60; i++) { const k = (i / 60) * L, off = 9 * Math.sin((k / L) * 7 * Math.PI); d += ` L${(v1[0] + ux * k - uy * off).toFixed(1)},${(v1[1] + uy * k + ux * off).toFixed(1)}`; }
  s += `<path d="${d}" fill="none" stroke="${C.rust}" stroke-width="4"/>`;
  s += t(455, 345, 'W⁻', { size: 24, weight: 700, fill: C.rust });
  // e- out, antineutrino out (arrow towards the vertex)
  s += ray(v2[0], v2[1], 700, 160, C.ink, 4) + t(716, 152, 'e⁻', { size: 24, weight: 700 });
  s += ray(700, 350, v2[0] + 6, v2[1] + 4, C.ink, 4) + t(716, 362, 'ν̄ₑ', { size: 24, weight: 700 });
  s += dot(v1[0], v1[1], C.mustard, 7) + dot(v2[0], v2[1], C.mustard, 7);
  s += t(v1[0] - 90, v1[1] + 66, 'quark level: d → u', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' }).replace(`x="${v1[0] - 90}"`, `x="${v1[0] - 130}"`);
  s += box(30, 525, 840, 100, ['β⁻ decay: n → p + e⁻ + ν̄ₑ, carried by a W⁻ boson (weak interaction).', 'Inside the neutron a down quark changes to an up quark: d → u.'], { size: 17, weight: 600, lh: 30 });
  add('01-beta-minus-feynman',
    svg(900, 650, 'β⁻ decay as a Feynman diagram', s),
    'Feynman diagram with time running upwards. A neutron n enters at the bottom and a proton p leaves at the top. At the first vertex a W⁻ boson, drawn as a wavy line, is emitted. At the second vertex the W⁻ becomes an electron e⁻ and an electron antineutrino. The antineutrino arrow points towards the vertex. At quark level a down quark changes into an up quark.',
    'In β⁻ decay a neutron becomes a proton by emitting a W⁻ boson, which becomes an electron and an electron antineutrino; a down quark changes to an up quark.',
    '## Interactions and exchange particles');
}
