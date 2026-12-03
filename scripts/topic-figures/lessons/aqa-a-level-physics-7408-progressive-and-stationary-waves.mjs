import { C, svg, panel, t, line, dot, box, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-progressive-and-stationary-waves');
export { slug, figures };

// 01 harmonics on a string fixed at both ends
{
  const xa = 240, l = 540, amp = 48, rows = [205, 325, 445];
  let s = panel(30, 110, 840, 420);
  const envelope = (cy, n, sign) => {
    let d = '';
    for (let i = 0; i <= 160; i++) { const x = (i / 160) * l; d += (i ? 'L' : 'M') + (xa + x).toFixed(1) + ',' + (cy - sign * amp * Math.sin((n * Math.PI * x) / l)).toFixed(1); }
    return `<path d="${d}" fill="none" stroke="${C.rust}" stroke-width="4"/>`;
  };
  const info = [['n = 1', 'first harmonic', 'f₁, l = λ/2'], ['n = 2', 'second harmonic', 'f₂ = 2f₁'], ['n = 3', 'third harmonic', 'f₃ = 3f₁']];
  rows.forEach((cy, i) => {
    const n = i + 1;
    s += line(xa, cy, xa + l, cy, C.panelEdge, 2);
    s += envelope(cy, n, 1) + envelope(cy, n, -1);
    for (let k = 0; k <= n; k++) s += dot(xa + (k * l) / n, cy, C.ink, 6);
    s += t(48, cy - 8, info[i][0], { size: 20, weight: 700 }) + t(48, cy + 14, info[i][1], { size: 15, fill: C.muted }) + t(48, cy + 36, info[i][2], { size: 17, weight: 700, fill: C.tealDark });
  });
  s += t(xa + l / 2, rows[0] - amp - 12, 'antinode', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' });
  s += t(xa, rows[2] + 38, 'node', { size: 16, weight: 700, anchor: 'middle' }) + t(xa + l, rows[2] + 38, 'node', { size: 16, weight: 700, anchor: 'middle' });
  s += box(30, 545, 840, 70, ['Harmonic n has n loops: λₙ = 2l/n and fₙ = n f₁.', 'Node to node is λ/2.'], { size: 18 });
  add('01-string-harmonics',
    svg(900, 640, 'Harmonics on a string fixed at both ends', s),
    'Three stationary-wave patterns on a string fixed at both ends, drawn as envelopes with nodes marked by dots. The first harmonic has one loop with l = λ/2 and frequency f₁. The second has two loops with f₂ = 2f₁. The third has three loops with f₃ = 3f₁. The nodes at the ends are marked and the middle of the first loop is an antinode.',
    'On a string fixed at both ends, harmonic n has n loops, wavelength 2l/n and frequency n times the first harmonic.',
    '## Harmonics on a string');
}
